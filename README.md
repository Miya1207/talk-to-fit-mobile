# 3D 健身计划

手机上用的健身工具，中英文可切换：680 个 3D 动作，自动生成 6 周训练计划和休息日，还能记饮食。下载一次后可以离线使用。

**打开：** https://miya1207.github.io/talk-to-fit-mobile/

## 装到 iPhone

1. 用 Safari 打开上面的网址。
2. 点“分享”→“添加到主屏幕”。
3. 从主屏幕打开就能用。不下载也可以在线看；健身房信号不好时，再到“离线下载”里提前下载计划里的动作（约 20 MB）。

请从主屏幕图标打开后再制定计划和下载：苹果手机里，Safari 和主屏幕图标的数据、模型是分开存的，不会同步。已经在 Safari 里练过的，在“训练”页最下面点“复制数据”，再到图标里点“粘贴数据”。

## 装到安卓手机

用 Chrome 打开网址，点右上角菜单 →“添加到主屏幕”或“安装应用”。

## 备份

默认每周一次，在完成训练时备份：安卓自动下载到“下载”文件夹，苹果弹出提示，点一下存到“文件”。换手机时在“训练计划”页底部点“用备份恢复”。

## 功能

- 按部位、全身、上下肢或推拉腿生成计划，也可以自己给每天选部位，每个动作都能看 3D 演示，也能换
- 自己规划：从动作库选动作，或粘贴文字、选计划截图导入。识别在手机上完成，不用大模型，图片不上传；拿不准的动作会请你确认
- 计划里有热身、核心和有氧：练前给出热身步骤，有氧排在休息日，可以记录每次几分钟
- 训练时显示进度和下一组，每做完一组有一句反馈，可以开语音；练完有小结
- 拍视频检查动作（试用，98 个）：深蹲、弓步、俯卧撑、平板支撑、臀桥、仰卧起坐、罗马尼亚硬拉、推肩、引体、侧平举、弯举、划船、凳上臂屈伸、开合跳和各种卧推。看幅度够不够、有没有塌腰、膝盖内扣、身体晃。用手机上的小模型找关节，再用固定规则判断，不用大模型，视频不上传；看不清就不判断
- 塑形：选最多两个想突出的部位（肩练宽、马甲线、臀、背、胸、手臂、大腿），重点部位多排，其他部位仍然全身练
- 收藏常练的动作：自己规划时直接从收藏里多选，自动生成的计划也优先用
- 看图勾选手边有的器材（可选），计划只用这些器材和徒手动作；也可以直接选健身房、只有哑铃或徒手
- 动作库可以按肌肉、按 50 种器械筛选，搜索框能搜动作和器械的中英文名字
- 每个动作都有中英文步骤，另有“做对的关键”：发力前怎么准备、最关键的细节、哪里该有感觉、常见错误怎么改，都写成短句，生词有解释。危险的地方单独标出来；填过高血压、骨质疏松、旧伤等情况，会先看到和自己有关的提醒。可以从步骤直接跳到对应的 3D 错误示范
- 默认中文，可以在“说明”和“我的”页切换成英文
- 五种分法都按同样的标准检查：每周次数、组数、单次上限、休息间隔和核心
- 建议哪天练、哪天休息；练前问睡眠、酸痛和精神，状态差就少排几组；根据训练记录估计恢复速度
- 先填身体情况（年龄、体型、运动量、疾病、旧伤）：该先看医生的不出计划，其他人按情况调整次数、组数和动作
- 为运动健身：跳高、速度、长跑、羽毛球、排球、篮球、足球、网球、乒乓球、滑雪、射箭、游泳、攀岩、公路车、高尔夫，每项都写明依据和研究有多少
- “哪里疼、哪里发力不对”：固定规则排查，严重情况直接提示就医，可一键把会加重的动作换掉，好了再换回来
- 补剂说明，以及吃之前和之后的恢复对比
- 可选的 AI：填自己的 Base URL 和密钥来定制计划，结果要过规则检查；密钥只存在手机里
- 饮食：计算每日热量和营养，训练日和休息日不同，列出日常食物；记录两周后倒推自己的实际消耗
- 记体重和体脂率：可以手动填，也可以选一张体脂秤 App 的截图自动读（在手机上识别，不上传）；体脂率会参与估算代谢
- 拍照估算热量：可以用自己的 AI 服务密钥（只存在手机里），也可以把照片发给常用的 AI App，再贴回结果
- 重量和次数自动填好，做完打勾就行，和计划不同再改：第一次自己填，之后按上次成绩加重、保持或减重；熟悉动作后可以自动排超级组和递减组
- 自动休息计时；“这一周”按实际训练更新，也可以自己打勾或改日期
- 计划和记录只存在自己的手机里，可以导出和导入备份
- 下载慢时可以导入模型包（可选）：从[夸克网盘](https://pan.quark.cn/s/4cb369eda281?pwd=kiNQ)（提取码 kiNQ）或[百度网盘](https://pan.baidu.com/s/1pPpV366vcjJSbjbScGh1zQ?pwd=arr7)（提取码 arr7）下载 zip，再在“说明”或“训练”页选中它，网页会核对每个模型，之后直接用手机里的

计划按固定规则生成，不能代替教练或医生。

## 训练计划的依据

每周组数、频率、次数、休息和余力的规则，对照了 [ACSM 2026 年指南](https://pubmed.ncbi.nlm.nih.gov/41843416/)、[Pelland 等 2025](https://pubmed.ncbi.nlm.nih.gov/41343037/) 等研究。完整出处，以及哪些规则没有直接的研究依据，都写在网站的“依据”页：每项运动先讲什么动作用到什么肌肉，再讲怎么练有什么效果，最后附论文链接。规则代码在 `web/src/plan/generate.ts`、`volume.ts`、`recovery.ts`、`sports.ts`、`evidence.ts`，以及 `web/src/diet/targets.ts`、`day.ts`。

## 开发

需要 Node.js 22 以上和 Python 3。

```bash
npm ci
npm test
npm run site   # 构建到 docs/，GitHub Pages 从这里发布
```

界面文字直接写中文，英文在 `web/src/en.json`，构建时由 `web/i18n-plugin.ts` 自动对应；漏翻会在测试里报错。每个动作需要什么器械在 `web/src/gear.json`，由 `scripts/gear.py` 生成；器械图片来自网站自己的 3D 模型。

动作步骤写在 `scripts/steps/*.txt`，由 `scripts/steps.py` 生成 `web/src/steps`。每一步对应动画的哪一段，写在 `scripts/steps/phases*.txt`，由 `scripts/play.py` 生成。

自己规划的文字解析在 `web/src/plan/own.ts`，动作的其他叫法在 `web/src/plan/aliases.json`，图片识别在 `picture.ts`。

动作检查的规则在 `web/src/check/rules.ts`（卧推）和 `web/src/check/moves.ts`（其他动作），阈值用本项目的 3D 动作从多个角度渲染后测出来。MediaPipe 固定在 0.10.21，因为更新的版本会向谷歌发送使用日志。

`docs/d` 里的动作数据由 `scripts/pack.py` 从原项目的 `data` 文件夹打包而来。模型包由 `scripts/models.py` 生成；下载链接填在 `web/src/plan/import.ts` 的 `PACK_LINKS`。

## 来源

- 3D 动作、人体模型和播放器：[talktofit-3d-exercises](https://github.com/cihataykas/talktofit-3d-exercises)（MIT，© Mustafa Cihat Aykaş）。本项目是非官方的修改版。
- 健身器械模型：[gym3d](https://github.com/devteamdrew/gym3d)（MIT）
- “做对的关键”参考了 Jeff Nippard、ATHLEAN-X、Squat University、Bret Contreras、Jeremy Ethier 等教练和物理治疗师的公开教学，文字是本项目自己写的，在 `scripts/steps/tips-*.txt`；安全提醒在 `hazards.txt`，医学依据列在网页的“依据”页。没有教练或医生审核过。
- 动作步骤的参考：[free-exercise-db](https://github.com/yuhonas/free-exercise-db)（Unlicense，公共领域）。文字是本项目自己写的，没有请教练审核。
- 训练周期、渐进加重和训练顺序的逻辑：[workout-tracker](https://github.com/Basartemiz/workout-tracker)（MIT，© Basartemiz）
- 食物营养数据：Food nutrition data from [TempoLife](https://tempolife.app)（CC-BY-4.0），只用了其中美国农业部 SR Legacy 的 137 种，加了中文名和常见份量
- [three.js](https://threejs.org)（MIT）、[Dexie.js](https://dexie.org)（Apache-2.0）
- 视频里的关节识别：[MediaPipe](https://github.com/google-ai-edge/mediapipe) Pose Landmarker 0.10.21（Apache-2.0，© The MediaPipe Authors）
- 图片文字识别：[tesseract.js](https://github.com/naptha/tesseract.js) 和 Tesseract 中文识别数据（Apache-2.0）

完整许可证见 [licenses.txt](licenses.txt)。
