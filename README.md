# P UI · Summit

**源于自然，服务于创造的 Vue 组件库与跨框架设计系统。**

Summit 以森林色彩、清晰排印与工程化布局，为个人网站、工具集合和参数工作台提供统一的界面基础。本仓库同时提供可复用的 npm 包 `summit-design-system` 和可交互的 Playground。

**[在线体验 →](https://p-ui.joesun911.workers.dev/)** · [组件 API](https://github.com/jusert/p-ui/blob/main/docs/COMPONENTS.md) · [源码](https://github.com/jusert/p-ui) · [版本记录](https://github.com/jusert/p-ui/releases)

[![CI](https://github.com/jusert/p-ui/actions/workflows/ci.yml/badge.svg)](https://github.com/jusert/p-ui/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](https://github.com/jusert/p-ui/blob/main/LICENSE)

## 效果预览

[![Summit Playground 桌面概览：森林主题、等高线图形、基础控件与参数面板](https://raw.githubusercontent.com/jusert/p-ui/main/docs/screenshots/overview-desktop.png)](https://p-ui.joesun911.workers.dev/)

点击截图进入在线 Playground。截图展示仓库中的界面示例；版本、字体与具体交互以在线页面为准。

| 演示页面                                                     | 可以体验的内容                                                                                                                                  |
| ------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------- |
| [设计基础](https://p-ui.joesun911.workers.dev/#colors)       | 品牌色彩与语义变量；[品牌标识](https://p-ui.joesun911.workers.dev/#brand)、[字体排印](https://p-ui.joesun911.workers.dev/#typography)可单独查看 |
| [基础组件](https://p-ui.joesun911.workers.dev/#components)   | 按钮、表单、滑块、选项卡、对话框与状态反馈                                                                                                      |
| [布局系统](https://p-ui.joesun911.workers.dev/#layouts)      | Portfolio 内容布局与 Workbench 参数工作台                                                                                                       |
| [Toolbox Web](https://p-ui.joesun911.workers.dev/#toolbox)   | 工具与资源卡片、搜索筛选和会话内添加网址                                                                                                        |
| [Robotics Lab](https://p-ui.joesun911.workers.dev/#robotics) | 二维双臂关节调节、末端位置读数与姿态播放                                                                                                        |

<details>
<summary>展开查看 Toolbox Web、Robotics Lab 与移动端截图</summary>

**Toolbox Web · 资源与工具布局**

[![Toolbox Web 桌面界面](https://raw.githubusercontent.com/jusert/p-ui/main/docs/screenshots/toolbox-desktop.png)](https://p-ui.joesun911.workers.dev/#toolbox)

**Robotics Lab · 参数与画布布局**

[![Robotics Lab 桌面界面](https://raw.githubusercontent.com/jusert/p-ui/main/docs/screenshots/robotics-desktop.png)](https://p-ui.joesun911.workers.dev/#robotics)

**移动端概览**

<img src="https://raw.githubusercontent.com/jusert/p-ui/main/docs/screenshots/overview-mobile.png" alt="Summit Playground 移动端概览" width="320" />

</details>

Toolbox 与 Robotics 是独立交互原型：Toolbox 状态仅保留在当前页面；Robotics 使用二维平面 2R 数学演示，不包含三维仿真、碰撞检测或硬件控制。

## 项目特性

- **跨框架主题**：以 `--s-` 语义变量和独立 CSS 提供森林主题、可选浅色主题及基础样式，可用于 Vue 或原生静态页面。
- **Vue 组件与布局**：提供表单、导航、反馈、参数面板和两类应用布局，支持 ESM、CommonJS 与 TypeScript 类型声明。
- **明确的交互约定**：使用可见标签、键盘焦点和显式事件；基础组件的状态由宿主管理，不隐式读写站点存储。
- **独立分发**：组件库与 Playground 分别构建，消费项目通过版本化 npm 包集成，保留自己的业务、路由与部署配置。

Vue 为可选 peer dependency：Vue 使用者需提供 Vue 3.5（兼容范围 `>=3.5.0 <4`）；仅使用 CSS 时无需安装 Vue。

## 快速开始

### Vue 应用

安装已发布的准确版本并提交锁文件，以下以 `0.2.1` 为例。可用版本请核对 [npm](https://www.npmjs.com/package/summit-design-system) 与 [Releases](https://github.com/jusert/p-ui/releases)。

```sh
npm install --save-exact summit-design-system@0.2.1
```

在已有 Vue 3.5 应用中使用：

```vue
<script setup lang="ts">
import { ref } from 'vue'
import 'summit-design-system/theme/summit.css'
import 'summit-design-system/fonts.css'
import 'summit-design-system/styles.css'
import { Button, Input } from 'summit-design-system'

const name = ref('summit-workspace')
const savedName = ref('')
</script>

<template>
  <Input v-model="name" label="工作空间名称" />
  <Button variant="primary" @click="savedName = name">保存名称</Button>
  <p role="status">{{ savedName ? `已保存：${savedName}` : '尚未保存' }}</p>
</template>
```

组件属性、事件和插槽见 [组件 API](https://github.com/jusert/p-ui/blob/main/docs/COMPONENTS.md)。

### 原生 HTML / CSS

在项目的 Node 构建脚本中导出资源：

```js
import { copySummitAssets } from 'summit-design-system/tools'

await copySummitAssets('./public/summit')
```

随后在页面中引入样式：

```html
<link rel="stylesheet" href="/summit/theme/tokens.css" />
<link rel="stylesheet" href="/summit/theme/light.css" />
<link rel="stylesheet" href="/summit/theme/fonts.css" />
<link rel="stylesheet" href="/summit/theme/primitives.css" />

<button class="s-button s-button--primary">保存</button>
```

浅色主题需先加载 `light.css`：在根元素设置 `data-theme="light"`，或在容器设置 `data-summit-theme="light"`。原生 CSS 接入时，交互行为由应用实现。

### 包入口

以下路径均以 `summit-design-system` 开头：

| 入口                | 用途                                        |
| ------------------- | ------------------------------------------- |
| 包根入口            | Vue 组件与布局，ESM / CommonJS / TypeScript |
| `/theme/summit.css` | 森林主题与语义变量                          |
| `/theme/light.css`  | 可选浅色主题覆盖                            |
| `/styles.css`       | 基础控件与排印                              |
| `/fonts.css`        | 字体声明与相对字体资源                      |
| `/shell.css`        | Sidebar / Header 外壳样式                   |
| `/tokens.json`      | 带版本信息的设计变量                        |
| `/assets/*`         | 字体、品牌与许可证资源                      |
| `/tools`            | Node 资源导出工具，无 Vue 依赖              |

## 本地开发

构建环境由 [`.node-version`](https://github.com/jusert/p-ui/blob/main/.node-version) 和 `package.json` 的 `packageManager` 固定：Node **24.24.0**、npm **11.21.3**。Node 最低要求为 **22.18.0**。Windows PowerShell 中请使用 `npm.cmd`。

```sh
git clone https://github.com/jusert/p-ui.git
cd p-ui
npm ci
npm run dev
```

访问 `http://127.0.0.1:5173`。开发服务仅绑定回环地址。

| 命令                       | 用途                                   |
| -------------------------- | -------------------------------------- |
| `npm run build`            | 构建组件库与 Playground                |
| `npm run build:lib`        | 组件库输出至 `dist`                    |
| `npm run build:playground` | 静态网站输出至 `playground-dist`       |
| `npm run theme:export`     | 从源主题生成跨框架 CSS、变量与版本信息 |
| `npm run preview`          | 在本机预览已构建的 Playground          |

修改主题请编辑 `src/theme`，然后运行 `theme:export`；不手动修改 `public/theme` 或 `src/generated`。

### 验证

先构建，再运行检查，以确保测试使用最新产物：

```sh
npm run build
npm run test:package
npm test
npm run test:pack
npm run release:check
npm run format:check
```

Playwright 默认使用本机 Chrome；也可设置 `PLAYWRIGHT_CHROMIUM_CHANNEL=chromium`，并先运行 `npx --no-install playwright install --with-deps chromium`。

`test:pack` 会在临时目录安装真实 tgz，验证纯 CSS、无需 Vue 的安装、Vue 单实例、ESM / CommonJS、类型及浏览器交互，不依赖相邻仓库。`test:installed` 和 `test:toolbox` 仅用于可选的本机下游回归。

## 发布与集成

GitHub CI 对 main / PR 进行验证；npm 库发布由版本标签触发，GitHub Release 与 npm 使用同一份通过安装验证的 tgz。消费项目独立升级与部署，不自动跟随库版本更新，也不覆盖已发布版本。

Playground 是独立静态站点，由 Cloudflare Workers 托管。部署产物为 `playground-dist`；npm 库产物为 `dist`。

版本、归档、可信发布和恢复流程见 [发布指南](https://github.com/jusert/p-ui/blob/main/docs/RELEASING.md)，接入方式见 [集成说明](https://github.com/jusert/p-ui/blob/main/docs/INTEGRATION.md)。

## 文档与目录

| 文档                                                                     | 内容                       |
| ------------------------------------------------------------------------ | -------------------------- |
| [设计规范](https://github.com/jusert/p-ui/blob/main/DESIGN.md)           | 品牌、视觉与交互约定       |
| [组件 API](https://github.com/jusert/p-ui/blob/main/docs/COMPONENTS.md)  | 属性、事件、插槽与使用边界 |
| [集成说明](https://github.com/jusert/p-ui/blob/main/docs/INTEGRATION.md) | Vue 与原生站点的接入方式   |
| [发布指南](https://github.com/jusert/p-ui/blob/main/docs/RELEASING.md)   | 版本与发布流程             |
| [变更记录](https://github.com/jusert/p-ui/blob/main/CHANGELOG.md)        | 各版本变更                 |
| [维护约定](https://github.com/jusert/p-ui/blob/main/AGENTS.md)           | 仓库结构与维护规则         |

```text
src/index.ts             公共组件入口
src/components/          可复用 Vue 组件
src/layouts/             Portfolio / Workbench 布局
src/theme/               源 CSS、字体声明与设计变量
src/views/               Playground 页面
public/                  可分发的品牌、字体与许可证
docs/                    API、集成、发布指南与截图
scripts/                 构建、归档与安装验证
.github/workflows/       CI 与 Tag Release
```

问题反馈与功能建议请提交至 [GitHub Issues](https://github.com/jusert/p-ui/issues)。

## 许可证与字体

项目代码使用 [MIT License](https://github.com/jusert/p-ui/blob/main/LICENSE)。第三方字体保留各自许可证：JetBrains Mono 使用 OFL-1.1，许可随字体分发。

钉钉进步体仅在已安装的本机字体或回环开发预览中使用；公开构建不分发该字体文件，缺少时回退到系统字体。根目录参考壁纸不进入应用、Git 或 npm 包。项目不使用第三方字体 CDN，详情见 [字体与资源记录](https://github.com/jusert/p-ui/blob/main/public/licenses/FONT-NOTICES.md)。
