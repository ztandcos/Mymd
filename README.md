# Mymd

一个轻量、优雅的本地 Markdown 编辑器，支持实时预览、亮暗主题切换和原生文件操作。

基于 **Tauri v2 + React + TypeScript** 构建，打包体积仅约 **10MB**。

![License](https://img.shields.io/badge/license-MIT-blue)
![Platform](https://img.shields.io/badge/platform-macOS-lightgrey)

## 功能特性

- **分栏编辑** — 左侧 CodeMirror 6 编辑器，右侧实时 Markdown 预览
- **亮暗主题** — 一键切换 Light / Dark 模式，全局 CSS 变量驱动
- **原生文件操作** — 打开、保存、另存为，支持快捷键
- **代码高亮** — 预览区支持 100+ 编程语言语法高亮
- **GFM 支持** — 表格、任务列表、删除线、自动链接等
- **快捷键** — `⌘N` 新建 / `⌘O` 打开 / `⌘S` 保存 / `⌘⇧S` 另存为

## 技术架构

```
┌─────────────────────────────────────────┐
│           Tauri v2 (Rust 主进程)         │
│  - 窗口管理、应用生命周期                  │
│  - tauri-plugin-dialog (原生文件对话框)    │
│  - tauri-plugin-fs (文件读写)             │
└──────────────┬──────────────────────────┘
               │ IPC
┌──────────────▼──────────────────────────┐
│          WebView (React 前端)             │
│                                          │
│  App.tsx (全局状态: content, theme)       │
│  ├── Toolbar (文件按钮 + 主题切换)         │
│  └── SplitPane (allotment 分栏)           │
│      ├── Editor (CodeMirror 6)           │
│      └── Preview (react-markdown)        │
└──────────────────────────────────────────┘
```

### 技术栈

| 层级 | 技术 | 用途 |
|------|------|------|
| 框架 | Tauri v2 | 桌面应用壳，原生能力 |
| 前端 | React 19 + TypeScript | UI 渲染 |
| 编辑器 | CodeMirror 6 | Markdown 编辑，语法高亮 |
| 预览 | react-markdown + remark-gfm | Markdown 渲染 |
| 代码高亮 | rehype-highlight + highlight.js | 预览区代码块高亮 |
| 分栏 | allotment | VS Code 风格可拖拽分栏 |
| 样式 | Tailwind CSS v4 | 原子化 CSS |
| 构建 | Vite | 前端打包 |
| 后端 | Cargo (Rust) | Tauri 编译 |

### 状态管理

没有引入 Redux / Zustand 等状态库。组件树足够浅，用 React 原生能力即可：

- `content: string` — `useState` 在 App.tsx，通过 props 传递给 Editor 和 Preview
- `theme: Theme` — `useContext` 全局主题上下文
- `fileState: FileState` — `useState` 管理文件路径、内容、修改状态

## 文件目录

```
Mymd/
├── package.json                  # npm 依赖和脚本
├── vite.config.ts                # Vite 打包配置 + Tailwind 插件
├── tsconfig.json                 # TypeScript 配置
├── index.html                    # 入口 HTML
├── CLAUDE.md                     # Claude Code 项目指引
│
├── src/                          # React 前端
│   ├── main.tsx                  # 入口：挂载 React 到 DOM
│   ├── App.tsx                   # 根组件：状态编排 + 快捷键注册
│   ├── index.css                 # 主题 CSS 变量 + 全局样式
│   ├── types.ts                  # 共享类型 (Theme, FileState)
│   │
│   ├── hooks/
│   │   ├── useTheme.ts           # 主题 Context Provider + localStorage 持久化
│   │   └── useFileOperations.ts  # 文件 I/O：调用 Tauri dialog/fs 插件
│   │
│   ├── components/
│   │   ├── Toolbar.tsx           # 顶栏：文件操作按钮 + 文件名 + 主题切换
│   │   ├── Editor.tsx            # CodeMirror 6 封装，Markdown 语言支持
│   │   ├── Preview.tsx           # react-markdown 实时预览
│   │   ├── SplitPane.tsx         # allotment 分栏封装
│   │   └── ThemeToggle.tsx       # 亮/暗主题切换按钮
│   │
│   └── lib/
│       ├── markdown.ts           # Markdown 插件配置 (remark-gfm, rehype-highlight)
│       └── codemirror-theme.ts   # CodeMirror 亮/暗主题 (EditorView.theme)
│
└── src-tauri/                    # Rust 后端 (Tauri)
    ├── Cargo.toml                # Rust 依赖
    ├── build.rs                  # Tauri 构建脚本
    ├── tauri.conf.json           # 窗口配置 + 打包配置
    ├── capabilities/
    │   └── default.json          # 安全权限声明 (dialog, fs)
    ├── icons/                    # 应用图标
    └── src/
        ├── main.rs               # Rust 入口
        └── lib.rs                # 注册 Tauri 插件 (dialog, fs)
```

## 快速开始

### 环境要求

- Node.js >= 18
- Rust (rustc >= 1.70)
- macOS / Windows / Linux

### 安装依赖

```bash
npm install
```

### 开发模式

```bash
npm run tauri dev
```

启动 Vite 开发服务器 + 原生窗口，修改前端代码自动热更新。

### 构建发布版

```bash
npm run tauri build
```

产物位置：
- macOS: `src-tauri/target/release/bundle/macos/Mymd.app`
- Windows: `src-tauri/target/release/bundle/msi/`
- Linux: `src-tauri/target/release/bundle/deb/`

## 后续计划

- [ ] 更多主题（自定义配色方案）
- [ ] 文件树侧边栏
- [ ] 多标签页
- [ ] 搜索替换
- [ ] 导出 PDF / HTML
- [ ] 字体大小调整
- [ ] Vim / Emacs 键位模式

## License

MIT
