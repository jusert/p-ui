# P UI 发布管理

仓库 https://github.com/jusert/p-ui，npm 包 summit-design-system。main / PR 只验证，版本标签发布库，消费项目独立升级部署。

## 环境与版本

- 使用 .node-version 的 Node 24.24.0 和 packageManager 的 npm 11.21.3。
- 直接依赖准确固定；兼容范围只用于 peerDependencies，宿主由自己的锁文件确定 Vue 实际版本。
- npm 版本、锁文件、CHANGELOG 标题与 v 前缀 Tag 必须一致，由 release:check 校验。
- 所有界面版本号从 package.json 生成。不要修改 src/generated。
- 0.2.0 为已交付的 vendor 基线，不重新生成覆盖。

## 常规发布

1. 在功能分支修改，选择语义版本，执行 `npm version <version> --no-git-tag-version`，更新 CHANGELOG。
2. 执行 `npm ci`、`npm run build`、`npm run test:package`、`npm test`、`npm run test:pack`、`npm run release:check` 和格式检查。
3. 提交 PR，CI 在没有同级仓库的 GitHub 托管环境重建并安装真实 tgz；通过后合并。
4. 在通过检查的准确提交上创建注释标签，例如 `git tag -a v0.2.1 -m "Release v0.2.1"`，推送该标签。
5. Release 工作流再次验证该 Tag，生成一次安装包，并将 tgz、SHA256、清单附到 GitHub Release。预发布标签自动标记 GitHub prerelease。
6. 启用 npm 可信发布后，工作流校验 SHA256 并将同一 tgz 发布至 npm，不重新构建或打包。
7. 核对 npm 版本、dist.integrity 和 GitHub 归档相同。消费项目另提依赖升级提交，测试后再部署。

pack:local 对不同内容的同版本归档拒绝覆盖。若开发时确需移除一个尚未发布的候选包，应明确核对它既无 Release、Tag 也无 Registry 版本；已发布版本只能递增。

## 首次 npm 引导

npm 要求包已存在、维护者有写权限且开启 2FA，才能配置 Trusted Publishing。首次使用完整可用的 `0.2.1-rc.0` 作为引导，不上传空壳包：

1. 创建公开仓库，提交候选源码，完成 CI 和对应预发布 Tag / Release。
2. 下载 CI 的 tgz 和校验文件，在已通过官方 npm 登录的维护者环境发布该 tgz，指定 `--tag next --ignore-scripts --access public`。可能需要维护者通过官方浏览器或双重验证确认。
3. 在 npm 包 Settings → Trusted publishing 配置 GitHub Actions：owner 为 jusert，repository 为 p-ui，workflow 为 **release.yml**，本工作流未使用命名 environment。也可使用新版本 npm 的 `npm trust github` 命令完成相同配置。
4. 仅在配置完成后设置 GitHub 仓库变量 `NPM_TRUSTED_PUBLISHING=true`。发布工作流具有 `id-token: write`，不添加长期 NPM_TOKEN。
5. 升为稳定版 0.2.1、更新 CHANGELOG，并经 CI 和 Tag 流程执行首次 OIDC 发布。配置应尽快验证；npm 当前要求新可信发布配置在两天内完成首次成功发布。

参考：[npm Trusted Publishing](https://docs.npmjs.com/trusted-publishers/)、[Registry trust 要求](https://api-docs.npmjs.com/)。

## 发布失败与恢复

- 验证或构建失败：修复源码，创建新候选版本；未发布前不要删除其他稳定版本。
- GitHub Release 附件不覆盖，禁止强推已有 Tag。
- npm 已成功但工作流后续记录失败：先核对该版本和完整性，禁止重复发布或重新打包。同一版本不能再次发布。
- 可信发布失败：核对 GitHub 仓库和 release.yml 精确匹配、2FA、可信配置有效期、托管 runner、CLI 版本。不要临时改为自动写入长期 token。
- 消费项目回退：恢复其准确依赖与锁文件并按原站点部署流程发布；组件库不强制消费项目升级。

## 仓库资源边界

Git 与 npm 收录分别检查。根目录钉钉字体、参考壁纸、构建产物、缓存与内部上线记录不入 Git。npm 只包含 files 白名单中的编译产物、类型、文档及允许再分发的资源，保留字体许可证。
