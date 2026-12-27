# 3D 健身计划

手机上用的中文健身工具：680 个 3D 动作，加上自动生成的 6 周训练计划。下载一次后可以离线使用。

**打开：** https://miya1207.github.io/talk-to-fit-mobile/

## 装到 iPhone

1. 用 Safari 打开上面的网址。
2. 点“分享”→“添加到主屏幕”。
3. 从主屏幕打开就能用。不下载也可以在线看；健身房信号不好时，再到“离线下载”里提前下载计划里的动作（约 20 MB）。

请从主屏幕图标打开后再制定计划和下载，Safari 和主屏幕图标的数据可能是分开存的。

## 装到安卓手机

用 Chrome 打开网址，点右上角菜单 →“添加到主屏幕”或“安装应用”。

## 备份

默认每周一次，在完成训练时备份：安卓自动下载到“下载”文件夹，苹果弹出提示，点一下存到“文件”。换手机时在“训练计划”页底部点“用备份恢复”。

## 功能

- 按部位、全身、上下肢或推拉腿生成计划，也可以自己给每天选部位，每个动作都能看 3D 演示，也能换
- 记录每组重量和次数，自动休息计时，下次训练自动建议重量
- 计划和记录只存在自己的手机里，可以导出和导入备份

计划按固定规则生成，不能代替教练或医生。

## 训练计划的依据

每周组数、频率、次数、休息和余力的规则，对照了 [ACSM 2026 年指南](https://pubmed.ncbi.nlm.nih.gov/41843416/)、[Pelland 等 2025](https://pubmed.ncbi.nlm.nih.gov/41343037/) 等研究。完整出处，以及哪些规则没有直接的研究依据，都写在网站的“使用说明 → 训练计划的依据”里。规则代码在 `web/src/plan/generate.ts` 和 `web/src/plan/volume.ts`。

## 开发

需要 Node.js 22 以上和 Python 3。

```bash
npm ci
npm test
npm run site   # 构建到 docs/，GitHub Pages 从这里发布
```

`docs/d` 里的动作数据由 `scripts/pack.py` 从原项目的 `data` 文件夹打包而来。

## 来源

- 3D 动作、人体模型和播放器：[talktofit-3d-exercises](https://github.com/cihataykas/talktofit-3d-exercises)（MIT，© Mustafa Cihat Aykaş）。本项目是非官方的修改版。
- 健身器械模型：[gym3d](https://github.com/devteamdrew/gym3d)（MIT）
- 训练周期、渐进加重和训练顺序的逻辑：[workout-tracker](https://github.com/Basartemiz/workout-tracker)（MIT，© Basartemiz）
- [three.js](https://threejs.org)（MIT）、[Dexie.js](https://dexie.org)（Apache-2.0）

完整许可证见 [licenses.txt](licenses.txt)。
