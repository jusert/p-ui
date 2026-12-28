# 组件库集成与回归

P UI 同时支持 Vue 应用和不使用框架的静态站点。业务路由、数学内核、Three.js 与 Cloudflare 部署配置由消费项目维护。

## 独立仓库 CI

`npm run test:pack` 在不依赖同级项目的情况下完成以下验证：

1. 使用 pack:local 生成实际 npm 归档，检查文件清单和版本。
2. 原生 fixture 安装 tgz，确认未安装 Vue，CSS 子路径可解析，资源导出保留相对字体路径、版本和许可证。
3. Vue fixture 安装相同 tgz 与准确 Vue 版本，验证 ESM / CommonJS 导出及运行时去重。
4. 独立执行 Vue 类型检查与 Vite 构建，确保消费 `.d.ts` 和包 exports，而非同级源码。
5. 浏览器加载 fixture，检查样式、按钮、NumberControl 双向绑定、Dialog Esc 与焦点返回。

临时目录 .package-smoke 和 artifacts 被 Git 忽略；安装或构建失败会保留候选文件供排查。

## 现有消费项目

| 项目         | 技术栈                                  | 复用方式                              |
| ------------ | --------------------------------------- | ------------------------------------- |
| toolbox-web  | 原生 HTML/CSS/JS、Workers Static Assets | 使用包的 CSS 与 Node 静态资源导出工具 |
| robotics-lab | Vue、TypeScript、Three.js               | 导入公共 Vue 组件、CSS 和字体         |

历史 0.2.0 通过固定 vendor tgz 在两个站点验证并上线。后续 Registry 版本发布后，消费项目使用 `npm install --save-exact summit-design-system@<version>` 并提交锁文件，不引用 ../p-ui/src，也不复制组件源码。

原生站点在自身构建中调用 copySummitAssets。Vue / Vite 应用导入主题、字体与基础样式，并确保部署资源附带字体许可证。

## 消费项目升级顺序

1. 确认 Registry 版本已存在，或从公开 GitHub Release 下载准确版本与 SHA256。
2. 用单独提交更新依赖来源和锁文件，检查 Vue 只保留宿主版本。
3. 执行业务单元测试、构建、键盘/手机检查和既有端到端测试。
4. 视觉与行为通过后，按消费项目原生产分支和 Cloudflare 配置部署。

本地可选工具 test:installed 默认检查历史 0.2.0 vendor，test:toolbox 检查手动启动的本机门户。它们只服务于本地跨仓库回归，不参与独立 CI。

历史上线截图和内部机器可读记录保留在本机，不收录公开组件库仓库；公共组件库只维护可复用规范与验证方法。
