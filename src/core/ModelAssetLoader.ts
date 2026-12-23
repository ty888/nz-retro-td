import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { EnemyType } from '../config/enemies';
import { TrapId } from '../config/traps';

interface ModelManifest {
  traps?: Partial<Record<TrapId, string>>;
  enemies?: Partial<Record<EnemyType, string>>;
}

/**
 * 预留 .glb / .gltf 高精 PBR 骨骼模型热替换管线。
 * 在 public/models/manifest.json 中登记文件路径后，启动时自动加载并无缝替换对应内置 3D 模型。
 */
export class ModelAssetLoader {
  private loader = new GLTFLoader();
  private trapCache = new Map<TrapId, THREE.Object3D>();
  private enemyCache = new Map<EnemyType, THREE.Object3D>();
  private loaded = false;

  async preloadFromManifest(): Promise<void> {
    if (this.loaded) return;
    this.loaded = true;
    try {
      const res = await fetch(`${import.meta.env.BASE_URL}models/manifest.json`, { cache: 'no-cache' });
      if (!res.ok) return;
      const manifest = (await res.json()) as ModelManifest;
      const tasks: Promise<void>[] = [];

      if (manifest.traps) {
        for (const [id, url] of Object.entries(manifest.traps)) {
          if (!url) continue;
          tasks.push(
            this.loadOne(url).then((obj) => {
              if (obj) this.trapCache.set(id as TrapId, obj);
            })
          );
        }
      }

      if (manifest.enemies) {
        for (const [type, url] of Object.entries(manifest.enemies)) {
          if (!url) continue;
          tasks.push(
            this.loadOne(url).then((obj) => {
              if (obj) this.enemyCache.set(type as EnemyType, obj);
            })
          );
        }
      }

      await Promise.all(tasks);
    } catch {
      // 无自定义 manifest 或网络不可用时静默回退内置模型
    }
  }

  private async loadOne(url: string): Promise<THREE.Object3D | null> {
    try {
      const resolved = /^https?:\/\//i.test(url)
        ? url
        : `${import.meta.env.BASE_URL}${url.replace(/^\/+/, '')}`;
      const gltf = await this.loader.loadAsync(resolved);
      gltf.scene.traverse((child) => {
        if ((child as THREE.Mesh).isMesh) {
          child.castShadow = true;
          child.receiveShadow = true;
        }
      });
      return gltf.scene;
    } catch {
      return null;
    }
  }

  getTrapClone(id: TrapId, targetHeight = 1.9): THREE.Object3D | null {
    const src = this.trapCache.get(id);
    if (!src) return null;
    return this.normalizeClone(src, targetHeight);
  }

  getEnemyClone(type: EnemyType, targetHeight = 2.0): THREE.Object3D | null {
    const src = this.enemyCache.get(type);
    if (!src) return null;
    return this.normalizeClone(src, targetHeight);
  }

  private normalizeClone(src: THREE.Object3D, targetHeight: number): THREE.Object3D {
    const clone = src.clone(true);
    const box = new THREE.Box3().setFromObject(clone);
    const size = box.getSize(new THREE.Vector3());
    const scale = targetHeight / Math.max(0.01, size.y);
    clone.scale.setScalar(scale);
    const scaledBox = new THREE.Box3().setFromObject(clone);
    const center = scaledBox.getCenter(new THREE.Vector3());
    clone.position.set(-center.x, -scaledBox.min.y, -center.z);
    return clone;
  }
}

export const modelAssets = new ModelAssetLoader();
