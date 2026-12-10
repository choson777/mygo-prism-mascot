# MyGO!!!!! × CRYCHIC 7人真像素桌宠 · Obsidian Prism 完整替换包

将 Antigravity UI 插件 **Obsidian Prism** 的原生四宠（桌宠屋顶本体 + Prism Dock「桌宠」控制面板 + RiNG Livehouse 选人舞台 + 32 项名场面羁绊图鉴）无损升级为 **BanG Dream! It's MyGO!!!!! × CRYCHIC** 全 7 人真像素桌宠套件。

> **零侵入保证**：仅替换桌宠相关 4 个模块，**100% 保持原版 Antigravity 输入框工具栏、模型选择器、512K 瓶子、`ui-runtime.js`、`style.css` 与 `schema.cjs` 不动**；安装前自动无损备份原版，随时一键还原。

![全 7 人真像素立绘总览](assets/qa-pixel-preview.png)

![全 7 人 12 组原作专属像素乐器特写](assets/qa-instruments-zoom.png)

---

## 核心亮点

- **全 7 人真像素精灵（78 帧无损 WebP + 原作专属乐器）**
  - **高松灯**（立式麦克风主唱）· **千早爱音**（粉红 ESP ULTRATONE 电吉他）· **要乐奈**（青绿渐变 ESP POTBELLY 主音吉他）· **长崎爽世**（长琴颈四弦 ESP GB 贝斯）· **椎名立希**（军鼓 + 金镲架子鼓）· **丰川祥子**（MyGO 黑 / CRYCHIC 白合成器键盘）· **若叶睦**（黑银薄荷边 Schecter 七弦电吉他）
  - 统一精调为 **`40px` 迷你像素尺寸**（实际身高约 `31px`，与原版四宠等高，Retina 2× 整数像素清晰锐利，写代码不遮视野），配套 **`9.5px` 迷你精巧气泡**。
- **高浓度发癫语料库（6657 × 木柜子精选 + 暗黑原作名场面）**
  - 过滤提纯 `sb6657.cn` 木柜子 / MyGO / Ave Mujica / CRYCHIC 纯净高热发癫语料（严格排除低俗擦边与无关条目），覆盖 **全 21 组两两配对**、`45+` 套多轮互撕小剧场（含扯头发互撕与像素梗道具弹出）及 `12` 套 CRYCHIC 白裙地狱回旋镖剧本。
  - 在输入框键入 `春日影 / 一辈子 / 扯头发 / 黄瓜 / 客服 / desuwa / 6657 / 木柜子 / 法玛斯 / 风花雪月 / mortis` 或 `/plan /compact /boost /grill-me` 等指令实时触发对应演出。
- **丝滑物理交互 & 零晃动气泡**
  - **全 7 人 7 层叠叠乐**：拖拽角色到同伴头顶踩头叠高（最高全员 7 层通天塔），拖底座可整串一起挪动甚至整串跨对话抛飞。
  - **力度分档甩飞 + 保龄球连环撞**：90ms 真实手速采样，轻放 0 弹跳 / 中抛流畅滑行 / 猛甩撞飞队友触发多米诺连环撞击。
  - **防卡死 & 零瞬移漫步引擎**：2.5D 借过错身、礼貌调头、贴墙避障，全对碰撞求解杜绝重叠卡死与瞬移弹开。
  - **气泡移动跟人 · 震动稳态**：走路/拖拽/抛飞时气泡平滑跟随，发抖/扯头发时保持 `0px` 纹丝不动；新点出来的气泡自动置顶。
  - **真实界面联动**：支持 Antigravity **Queue 排队框顶飞 / 踩空坠落**与 **Side Conversation 侧边对话跨屏抛飞**。
- **三路一键秒开关（`0% CPU` 休眠）**
  - 点击输入框屋顶最右侧极简 **`× / 🐧`** 按钮；
  - 按全局快捷键 **`Option + Shift + M`**（Windows：**`Alt + Shift + M`**）；
  - 或右键任意角色点击 **`😴 收起`**。
- **全套 Obsidian Prism Dock UI 同步替换**
  - 专属 Dock「桌宠」面板（`MyGO!!!!! 5人` / `CRYCHIC 白裙 5人` / `全 7 人同框` / 服装时代切换 / 7 人单人自由点名）、**RiNG Livehouse 7 人真像素选人舞台** 与 **32 项名场面羁绊图鉴**。

---

## 快速安装（给已安装 Obsidian Prism 的用户）

### 方式一：直接下载离线双击包（零依赖，无需 Node / git）
1. 下载本仓库里的 [`release/mygo-prism-mascot-portable-v1.zip`](release/mygo-prism-mascot-portable-v1.zip) 并**完整解压**；
2. **macOS**：双击 `安装-Mac双击.command`（首次若拦截，右键 → 打开即可）；
   **Windows**：双击 `安装-Windows双击.bat`；
3. 自动备份原版四宠并触发 `Obsidian Prism` 后台热刷新（若未立即切换，按 `Cmd+Shift+P` / `Ctrl+Shift+P` 执行 `Reload Window`），打开右侧 Prism Dock「桌宠」页签选择阵容即可。
4. **随时一键还原原版四宠**：双击对应的 `还原原版-Mac双击.command` 或 `还原原版-Windows双击.bat`。

### 方式二：克隆仓库通过 Node 脚本安装 / 开发
```bash
git clone https://github.com/choson777/mygo-prism-mascot.git
cd mygo-prism-mascot

# 编译沙盒、Prism 单文件包与离线双击包
node scripts/build-sandbox.mjs
node scripts/build-prism-bundle.mjs
node scripts/build-portable-release.mjs

# 自动备份原版并无损装入本机 Obsidian Prism（自动热刷新）
node scripts/install-to-prism.mjs

# 随时一键无损还原回原版四宠
node scripts/restore-prism.mjs
```

### 浏览器独立沙盒预览
无需安装任何依赖，直接在浏览器打开 [`sandbox/index.html`](sandbox/index.html) 即可试玩全套物理交互、7 层叠叠乐、保龄球碰撞、Queue 顶飞与跨对话抛飞。

---

## 仓库结构

```text
├── src/
│   ├── mygo-assets.js              # 78 帧全 7 人 + 专属乐器 + 像素梗道具 WebP 图集
│   ├── mygo-bond-core.js           # 7 人羁绊等级 & 32 项名场面图鉴核心存储
│   ├── mygo-dialogues-sb6657.js    # 精选纯净 sb6657 木柜子发癫主语料包（21 对全覆盖）
│   ├── mygo-dialogues-mygo.js      # 暗黑原作高能扯头发剧场 & 42 组踩头互怼库
│   ├── mygo-mascot-rig.js          # 桌宠渲染、物理引擎、气泡追踪与一键休眠核心
│   ├── prism-dropin-adapter.js     # Obsidian Prism 桥接适配层（含 Queue / 侧边对话 / 快捷键）
│   ├── prism-dock-tab-mascot.js    # Prism Dock「桌宠」7 人专属控制面板
│   ├── prism-dock-mascot-stage.js  # RiNG Livehouse 7 人真像素选人舞台弹窗
│   └── prism-mascot-codex-ui.js    # 7 人 32 项名场面羁绊图鉴弹窗
├── dist/dual-mascot-rig.js         # 编译好的零依赖单文件 drop-in 产物
├── sandbox/                        # 独立浏览器预览沙盒
├── release/                        # 免依赖 Mac / Windows 离线双击安装包 (.zip)
└── scripts/                        # 构建、无损安装、一键还原与像素乐器绘制管线
```

## 致谢与声明
- 本项目为粉丝向同人桌面交互扩展，角色与设定版权归 BanG Dream! / Bushiroad 官方所有。
- 适配自 [Obsidian Prism](https://github.com) 的桌宠通道协议，社区玩梗灵感源自 `sb6657.cn` 公开弹幕库（已做严格过滤与二次精编）。
