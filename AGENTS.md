# p-ui / Summit 维护约定

## 范围

这是独立的 Summit 设计系统与可交互 Playground，技术栈为 Vue 3 + TypeScript + Vite。

- 用户已授权三个项目的本地共享库迁移。相邻 toolbox-web 与 robotics-lab 通过版本化 npm 包复用，禁止复制组件源码；保留业务、路由、Three.js 与独立 Cloudflare 配置。
- 用户已授权公开仓库 jusert/p-ui、GitHub CI / Tag / Release 和 npm 分发流程。本次首次发布先以 0.2.1-rc.0 建立 npm 包，再配置可信发布并发布稳定版；操作使用已认证账号。后续生产站点升级及未获授权的发布仍需按用户指示执行。
- 保留根目录用户原始字体与参考图；不删除、不覆盖。参考壁纸不得进入 public、导入图或 dist。
- 不自动分发 DingTalk JinBuTi。仅回环开发预览，字体授权状态见 public/licenses/FONT-NOTICES.md。

## 结构与约定

- 所有语义主题变量在 src/theme/tokens.css，前缀 --s-。跨框架基础样式在 primitives.css，字体在 fonts.css。
- 修改源主题后通过 npm run theme:export 生成 public/theme；不手改生成文件。库输出 dist，Playground 输出 playground-dist。
- 公共入口 src/index.ts；npm exports、类型、CSS、允许分发的字体和许可证必须同时维护。Vue 是 optional peer，组件使用者负责提供 Vue 3.5；原生 CSS 使用者不安装 Vue。
- 使用固定依赖版本与 package-lock.json。消费项目暂用 vendor 下固定版本 tgz，升级需新版本与完整回归；禁止链接到同级源码目录或直接改 node_modules。
- Node 构建版本见 .node-version；CI 的 Node、npm 与 GitHub Actions 引用必须准确固定。Vue 的 peer 范围是兼容性声明，实际消费版本仍由宿主锁文件固定。
- 版本唯一来源为 package.json，界面版本由 theme:export 生成到 src/generated，不手改。标签、锁文件、CHANGELOG 与包版本必须一致。
- 正式发布仅由版本标签触发；main/PR 运行 CI，不自动升级消费项目。Release 与 npm 必须使用同一个通过安装测试的 tgz，禁止覆盖已发布版本。
- 字体和壁纸的 npm files 白名单与 Git 忽略边界分别核对；不要以“没有进 npm 包”为由把受限原文件提交到 Git。
- 可复用 Vue 组件放 src/components，统一从 index.ts 导出；布局放 src/layouts。
- Playground 页面状态留在页面，不让基础组件隐式读取 localStorage 或站点业务。
- 新组件使用可见 label、原生语义、可见焦点和显式事件。图标按钮有可读名称；状态不能只靠颜色。
- 控制亮绿色面积。避免新增光晕、玻璃拟态、胶囊、大圆角和装饰性动画。
- 项目未要求多代理；不主动创建子代理。

## 验证

```powershell
npm.cmd run build
npm.cmd run test:package
npm.cmd test
npm.cmd run test:pack
npm.cmd run release:check
```

构建包含严格类型检查与跨框架主题导出。浏览器测试默认使用本机 Chrome，也可设 PLAYWRIGHT_CHROMIUM_CHANNEL=chromium。构建后测试才会检查到最新代码。针对修改内容做必要的键盘、手机布局、无障碍或资源打包检查；不要添加只重复实现的测试。

test:pack 自动构建、打包，并在临时目录安装 tgz 验证原生 CSS / Vue / ESM / CJS / 类型和浏览器交互，不依赖同级仓库。test:installed 和 test:toolbox 仅供可选的本机下游回归，不属于独立 CI 的前置条件。

Windows PowerShell 使用 npm.cmd，避免更改机器执行策略。开发服务仅绑定 127.0.0.1。不得为字体问题绕开授权或改为未经核实的外部 CDN。

文档需与实际 API、交互和发布边界一致。未完整实现的实验能力必须标明原型范围。
