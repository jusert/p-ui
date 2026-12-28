# P UI · Summit

Vue 3 组件库与跨框架设计系统。自然秘境 × 工程极简主义。

源码仓库：[jusert/p-ui](https://github.com/jusert/p-ui) · npm 包：`summit-design-system`

提供 ESM / CommonJS、TypeScript 声明、13 个基础及特色组件、两类布局、独立 CSS、森林与浅色主题、品牌和允许分发的字体资源。Vue 是 optional peer：Vue 应用提供已有 Vue 3.5，原生 CSS 使用者不安装 Vue。

## 使用

稳定版发布后安装准确版本，并提交锁文件：

```sh
npm install --save-exact summit-design-system@0.2.1
```

预发布使用准确的 `0.2.1-rc.0`，不在生产项目使用浮动 next / latest。历史 `0.2.0` 已在两个站点通过 vendor tgz 验证，不覆盖该归档。

Vue：

```ts
import 'summit-design-system/theme/summit.css'
import 'summit-design-system/fonts.css'
import 'summit-design-system/styles.css'
import { Button, Input, NumberControl, Dialog, ParameterPanel } from 'summit-design-system'
```

原生静态站点在自己的构建中导出已安装版本的资源：

```js
import { copySummitAssets } from 'summit-design-system/tools'
await copySummitAssets('./public/summit')
```

```html
<link rel="stylesheet" href="/summit/theme/tokens.css" />
<link rel="stylesheet" href="/summit/theme/light.css" />
<link rel="stylesheet" href="/summit/theme/fonts.css" />
<link rel="stylesheet" href="/summit/theme/primitives.css" />
<button class="s-button s-button--primary">保存</button>
```

可选的浅色覆盖通过 `data-theme="light"` 或 `data-summit-theme="light"` 激活。纯 CSS 入口不替代应用的 JavaScript 行为；图标已编入 Vue 库。

## 公开入口

以下子路径均以 `summit-design-system` 开头：

| 路径                | 用途                                      |
| ------------------- | ----------------------------------------- |
| 包根入口            | Vue 组件、布局，ESM / CommonJS 与类型声明 |
| `/theme/summit.css` | Summit 森林主题与语义变量                 |
| `/theme/light.css`  | 可选浅色覆盖                              |
| `/styles.css`       | 基础控件、排印与布局                      |
| `/fonts.css`        | 字体声明与相对字体资源                    |
| `/shell.css`        | Sidebar / Header 外壳                     |
| `/tokens.json`      | 带版本的设计变量                          |
| `/assets/*`         | fonts / brand / licenses 静态资源         |
| `/tools`            | Node 资源导出工具，无 Vue 依赖            |

组件 API 见 [COMPONENTS.md](docs/COMPONENTS.md)。

## 开发与验证

CI 固定 Node **24.24.0**、npm **11.21.3**，版本见 `.node-version` 和 packageManager。Node 最低要求为 22.18；Windows 使用 npm.cmd。

```sh
npm ci
npm run dev -- --port 5175
npm run build
npm run test:package
npm test
npm run test:pack
npm run release:check
npm run format:check
```

库产物在 `dist`，Playground 在 `playground-dist`，两者独立构建、互不清理。单独命令为 `build:lib`、`build:playground`。

Playwright 默认使用本机 Chrome。CI 设置 `PLAYWRIGHT_CHROMIUM_CHANNEL=chromium`，先执行 `npx --no-install playwright install --with-deps chromium`。

`test:pack` 在临时项目中真实安装 tgz，验证原生 CSS / 字体导出、无需 Vue 的安装、Vue 单实例、ESM / CommonJS、类型声明、Vite 构建和浏览器交互。它不依赖同级 toolbox-web 或 robotics-lab 仓库。

`pack:local` 构建并验证归档，输出 tgz、SHA256 和清单到 artifacts。同版本内容不同会拒绝覆盖。`test:installed` 与 `test:toolbox` 仅是可选的本机历史消费项目回归工具。

## 发布管理

- main / PR 执行 CI，不发布包、不更新消费站点。
- `v*` 标签触发完整验证与 GitHub Release，Tag 必须与 package.json、锁文件及 CHANGELOG 一致。
- Release 上传验证过的 tgz 和 SHA256；npm 使用同一份归档，发布时不重新打包。
- 预发布发布到 npm 的 next，稳定版发布到 latest；消费项目始终安装准确版本。
- 首次包通过已认证维护者发布完整的预发布版本，建立包所有权；随后配置 npm Trusted Publishing。
- npm 可信发布就绪后将仓库变量 `NPM_TRUSTED_PUBLISHING` 设为 true。后续 Tag 工作流使用 OIDC，无长期 NPM_TOKEN。
- 不强推已有标签，不覆盖发布过的归档。消费项目单独升级、回归和部署。

完整操作、首次发布与恢复流程见 [RELEASING.md](docs/RELEASING.md)。

## 字体与资源

JetBrains Mono 使用 OFL-1.1，许可随字体分发。钉钉进步体的网页再分发尚未取得明确许可，仅支持 local()；原字体与参考壁纸不进入 Git 或 npm 包，也不转换、切分。

本机回环开发预览可读取自行提供的原钉钉字体；公开克隆缺少该文件时正常回退。没有第三方字体 CDN。详见 [字体记录](public/licenses/FONT-NOTICES.md)。

## 目录

```text
src/index.ts             公共组件入口
src/components/          通用组件实现
src/layouts/             Portfolio / Workbench
src/theme/               CSS、字体与设计变量
src/views/               独立 Playground
scripts/                 构建、归档、元数据与安装验证
.github/workflows/       CI、复用验证、Tag Release
public/                  可分发的品牌、字体与许可
```

[设计规范](DESIGN.md) · [维护约定](AGENTS.md) · [集成方式](docs/INTEGRATION.md) · [变更记录](CHANGELOG.md)
