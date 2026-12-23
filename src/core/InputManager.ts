export type ActionKeyCallback = (code: string) => void;

export class InputManager {
  readonly keys = new Set<string>();
  mouseX = 0;
  mouseY = 0;
  mouseDownLeft = false;
  mouseDownRight = false;
  isPointerLocked = false;
  private dx = 0;
  private dy = 0;
  private wheelDelta = 0;
  private enabled = false;
  private onAction?: ActionKeyCallback;
  private onLeftClick?: () => void;
  private onRightClick?: () => void;
  private onLockChange?: (locked: boolean) => void;

  private canvas: HTMLCanvasElement;

  constructor(canvas: HTMLCanvasElement) {
    this.canvas = canvas;
    window.addEventListener('keydown', this.handleKeyDown);
    window.addEventListener('keyup', this.handleKeyUp);
    window.addEventListener('mousemove', this.handleMouseMove);
    window.addEventListener('mousedown', this.handleMouseDown);
    window.addEventListener('mouseup', this.handleMouseUp);
    window.addEventListener('wheel', this.handleWheel, { passive: true });
    window.addEventListener('contextmenu', this.handleContextMenu);
    document.addEventListener('pointerlockchange', this.handlePointerLockChange);
  }

  bindCallbacks(cbs: {
    onAction?: ActionKeyCallback;
    onLeftClick?: () => void;
    onRightClick?: () => void;
    onLockChange?: (locked: boolean) => void;
  }): void {
    this.onAction = cbs.onAction;
    this.onLeftClick = cbs.onLeftClick;
    this.onRightClick = cbs.onRightClick;
    this.onLockChange = cbs.onLockChange;
  }

  setEnabled(enabled: boolean): void {
    this.enabled = enabled;
    if (!enabled) {
      this.keys.clear();
      this.mouseDownLeft = false;
      this.mouseDownRight = false;
      this.exitPointerLock();
    }
  }

  requestPointerLock(): void {
    try {
      const p = this.canvas.requestPointerLock?.() as unknown as Promise<void> | undefined;
      if (p && typeof p.catch === 'function') p.catch(() => {});
    } catch {
      // 忽略浏览器拒绝 PointerLock 异常
    }
  }

  exitPointerLock(): void {
    try {
      if (document.pointerLockElement) {
        document.exitPointerLock?.();
      }
    } catch {
      // ignore
    }
  }

  consumeMouseDelta(): { dx: number; dy: number } {
    const out = { dx: this.dx, dy: this.dy };
    this.dx = 0;
    this.dy = 0;
    return out;
  }

  consumeWheel(): number {
    const out = this.wheelDelta;
    this.wheelDelta = 0;
    return out;
  }

  getMouseNDC(): { x: number; y: number } {
    const rect = this.canvas.getBoundingClientRect();
    const x = ((this.mouseX - rect.left) / Math.max(1, rect.width)) * 2 - 1;
    const y = -((this.mouseY - rect.top) / Math.max(1, rect.height)) * 2 + 1;
    return { x, y };
  }

  private handleKeyDown = (e: KeyboardEvent): void => {
    if (!this.enabled) return;
    if (e.code === 'Tab' || e.code === 'Space') {
      e.preventDefault();
    }
    if (!e.repeat) {
      this.onAction?.(e.code);
    }
    this.keys.add(e.code);
  };

  private handleKeyUp = (e: KeyboardEvent): void => {
    this.keys.delete(e.code);
  };

  private handleMouseMove = (e: MouseEvent): void => {
    this.mouseX = e.clientX;
    this.mouseY = e.clientY;
    if (this.isPointerLocked && this.enabled) {
      this.dx += e.movementX;
      this.dy += e.movementY;
    }
  };

  private handleMouseDown = (e: MouseEvent): void => {
    if (!this.enabled) return;
    const target = e.target as HTMLElement | null;
    if (target && target !== this.canvas && target.closest('.pointer-auto, button, .trap-hotbar-slot, .weapon-chip, .branch-modal, .menu-backdrop')) {
      return;
    }
    if (e.button === 0) {
      this.mouseDownLeft = true;
      this.onLeftClick?.();
    } else if (e.button === 2) {
      this.mouseDownRight = true;
      this.onRightClick?.();
    }
  };

  private handleMouseUp = (e: MouseEvent): void => {
    if (e.button === 0) this.mouseDownLeft = false;
    if (e.button === 2) this.mouseDownRight = false;
  };

  private handleWheel = (e: WheelEvent): void => {
    if (!this.enabled) return;
    this.wheelDelta += e.deltaY;
  };

  private handleContextMenu = (e: MouseEvent): void => {
    if (this.enabled) e.preventDefault();
  };

  private handlePointerLockChange = (): void => {
    this.isPointerLocked = document.pointerLockElement === this.canvas;
    this.onLockChange?.(this.isPointerLocked);
  };

  dispose(): void {
    window.removeEventListener('keydown', this.handleKeyDown);
    window.removeEventListener('keyup', this.handleKeyUp);
    window.removeEventListener('mousemove', this.handleMouseMove);
    window.removeEventListener('mousedown', this.handleMouseDown);
    window.removeEventListener('mouseup', this.handleMouseUp);
    window.removeEventListener('wheel', this.handleWheel);
    window.removeEventListener('contextmenu', this.handleContextMenu);
    document.removeEventListener('pointerlockchange', this.handlePointerLockChange);
  }
}
