# 自定义 .glb 高精 3D 模型热替换说明

本项目已内置 `ModelAssetLoader`（`src/core/ModelAssetLoader.ts`），支持直接替换为高精度 PBR `.glb / .gltf` 模型（例如使用 Tripo3D / Meshy 生成或从 Sketchfab 获取的 CC0 模型）：

1. 将导出的 `.glb` 文件放到本目录子文件夹中，例如：
   - `public/models/traps/aegis88.glb`
   - `public/models/enemies/boss.glb`
2. 在 `public/models/manifest.json` 中登记路径：
   ```json
   {
     "traps": {
       "aegis88": "/models/traps/aegis88.glb"
     },
     "enemies": {
       "boss": "/models/enemies/boss.glb"
     }
   }
   ```
3. 刷新页面即可自动加载并归一化尺寸替换内置模型，未登记的单位继续使用内置 3D 模型且不会触发任何 404 报错。

可用 ID：
- Traps: `aegis88`, `titan98`, `crynet`, `skysam`, `wallLaser`, `windTox`, `plasmaCeil`, `qRepair`
- Enemies: `cyborg`, `hound`, `heavy`, `hammer`, `bomber`, `emp`, `fighter`, `gunship`, `boss`
