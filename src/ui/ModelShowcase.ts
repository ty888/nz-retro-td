import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { EnemyType } from '../config/enemies';
import { BranchKey, TrapId } from '../config/traps';
import { PixelTextures } from '../core/PixelTextures';
import { buildEnemyModel } from '../entities/EnemyModels';
import { buildTrapModel } from '../entities/TrapModels';

/**
 * 360° 实时 3D 模型展台组件（用于怪物图鉴与陷阱图鉴）。
 * 支持鼠标拖拽旋转、滚轮缩放、空闲自转展示，关闭时彻底释放 WebGL 上下文。
 */
export class ModelShowcase {
  private canvas: HTMLCanvasElement;
  private renderer: THREE.WebGLRenderer;
  private scene: THREE.Scene;
  private camera: THREE.PerspectiveCamera;
  private textures: PixelTextures;
  private modelGroup = new THREE.Group();
  private rafId = 0;
  private rotY = 0.55;
  private rotX = 0.22;
  private dist = 4.6;
  private dragging = false;
  private lastX = 0;
  private lastY = 0;
  private disposed = false;

  constructor(canvas: HTMLCanvasElement, textures: PixelTextures) {
    this.canvas = canvas;
    this.textures = textures;

    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    this.renderer.setSize(canvas.clientWidth || 380, canvas.clientHeight || 250, false);
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.25;

    this.scene = new THREE.Scene();
    const pmrem = new THREE.PMREMGenerator(this.renderer);
    this.scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    pmrem.dispose();

    const hemi = new THREE.HemisphereLight(0xe0f2fe, 0x1e293b, 1.3);
    const key = new THREE.DirectionalLight(0xffffff, 1.5);
    key.position.set(5, 8, 6);
    const rim = new THREE.DirectionalLight(0x38bdf8, 0.85);
    rim.position.set(-5, 3, -4);
    this.scene.add(hemi, key, rim);

    // 精致科技感圆形展示底座
    const ped = new THREE.Mesh(
      new THREE.CylinderGeometry(1.55, 1.72, 0.16, 32),
      new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.35, metalness: 0.78 })
    );
    ped.position.y = -0.08;
    const pedRing = new THREE.Mesh(
      new THREE.TorusGeometry(1.56, 0.03, 8, 40),
      new THREE.MeshBasicMaterial({ color: 0x38bdf8 })
    );
    pedRing.rotation.x = Math.PI / 2;
    pedRing.position.y = 0.01;
    this.scene.add(ped, pedRing);

    this.scene.add(this.modelGroup);

    const aspect = (canvas.clientWidth || 380) / Math.max(1, canvas.clientHeight || 250);
    this.camera = new THREE.PerspectiveCamera(42, aspect, 0.1, 40);

    canvas.addEventListener('pointerdown', this.onDown);
    window.addEventListener('pointermove', this.onMove);
    window.addEventListener('pointerup', this.onUp);
    canvas.addEventListener('wheel', this.onWheel, { passive: false });

    this.loop();
  }

  private clearModel(): void {
    while (this.modelGroup.children.length > 0) {
      const child = this.modelGroup.children[0];
      this.modelGroup.remove(child);
    }
  }

  private fitObject(obj: THREE.Object3D): void {
    obj.traverse((n) => {
      const m = n as THREE.Mesh;
      if (m.isMesh && m.material && (m.material as THREE.Material).side === THREE.DoubleSide && m.geometry instanceof THREE.PlaneGeometry) {
        // 隐藏战斗头顶血条
        if (m.position.y > 0.9 || m.position.y < -1.5) m.visible = false;
      }
    });

    const box = new THREE.Box3().setFromObject(obj);
    const size = box.getSize(new THREE.Vector3());
    const maxDim = Math.max(size.x, size.y, size.z, 0.5);
    const scale = 2.05 / maxDim;
    obj.scale.setScalar(scale);

    const scaledBox = new THREE.Box3().setFromObject(obj);
    const center = scaledBox.getCenter(new THREE.Vector3());
    obj.position.set(-center.x, -scaledBox.min.y + 0.04, -center.z);
    this.dist = 4.3;
  }

  showTrap(trapId: TrapId, level = 1, branch?: BranchKey): void {
    this.clearModel();
    const built = buildTrapModel(trapId, level, branch, this.textures, 1);
    built.hpBarBg.visible = false;
    built.hpBarFill.visible = false;
    built.empIcon.visible = false;
    this.fitObject(built.root);
    this.modelGroup.add(built.root);
  }

  showEnemy(enemyType: EnemyType): void {
    this.clearModel();
    const built = buildEnemyModel(enemyType, this.textures);
    built.hpBg.visible = false;
    built.hpFill.visible = false;
    this.fitObject(built.root);
    this.modelGroup.add(built.root);
  }

  private onDown = (e: PointerEvent): void => {
    this.dragging = true;
    this.lastX = e.clientX;
    this.lastY = e.clientY;
  };

  private onMove = (e: PointerEvent): void => {
    if (!this.dragging) return;
    this.rotY += (e.clientX - this.lastX) * 0.012;
    this.rotX = THREE.MathUtils.clamp(this.rotX + (e.clientY - this.lastY) * 0.008, -0.35, 1.15);
    this.lastX = e.clientX;
    this.lastY = e.clientY;
  };

  private onUp = (): void => {
    this.dragging = false;
  };

  private onWheel = (e: WheelEvent): void => {
    e.preventDefault();
    this.dist = THREE.MathUtils.clamp(this.dist + e.deltaY * 0.004, 2.2, 8.0);
  };

  private loop = (): void => {
    if (this.disposed) return;
    this.rafId = requestAnimationFrame(this.loop);
    if (!this.dragging) this.rotY += 0.008;

    const w = this.canvas.clientWidth || 380;
    const h = this.canvas.clientHeight || 250;
    if (this.canvas.width !== w || this.canvas.height !== h) {
      this.renderer.setSize(w, h, false);
      this.camera.aspect = w / Math.max(1, h);
      this.camera.updateProjectionMatrix();
    }

    const cx = Math.sin(this.rotY) * Math.cos(this.rotX) * this.dist;
    const cz = Math.cos(this.rotY) * Math.cos(this.rotX) * this.dist;
    const cy = 0.95 + Math.sin(this.rotX) * this.dist;
    this.camera.position.set(cx, cy, cz);
    this.camera.lookAt(0, 0.95, 0);

    this.renderer.render(this.scene, this.camera);
  };

  dispose(): void {
    if (this.disposed) return;
    this.disposed = true;
    cancelAnimationFrame(this.rafId);
    this.canvas.removeEventListener('pointerdown', this.onDown);
    window.removeEventListener('pointermove', this.onMove);
    window.removeEventListener('pointerup', this.onUp);
    this.canvas.removeEventListener('wheel', this.onWheel);
    this.clearModel();
    this.renderer.dispose();
  }
}
