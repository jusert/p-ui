# Changelog

## 0.2.1

- 正式提供公共 GitHub 仓库、版本化 Release 归档和 npm Registry 分发流程。
- 使用 GitHub Actions OIDC 可信发布同一份已通过独立安装与浏览器测试的 tgz，无需长期发布令牌。
- 保持 0.2.0 的组件 API 和主题兼容；消费项目独立固定依赖版本并回归部署。

## 0.2.1-rc.0

- Bootstrap the public jusert/p-ui repository and npm package ownership.
- Add pinned GitHub CI and tag-based Release workflows with optional npm OIDC publishing.
- Validate the actual npm archive in isolated native and Vue consumer projects, including browser behavior.
- Generate the displayed version from package.json and normalize declaration line endings.
- Preserve published archives and record SHA256 checksums; publish the same tested archive everywhere.
- Exclude restricted local fonts, reference wallpaper, caches and local rollout records from Git.

## 0.2.0

- Publishable ESM / CommonJS Vue component entry and TypeScript declarations.
- Explicit CSS, Summit forest / light themes, fonts, brand assets and license exports.
- Independent library and Playground outputs; no Playground or private font in npm package.
- Optional Vue peer so native CSS consumers do not require a Vue runtime.
- Versioned package asset-copy utility for native static sites.

## 0.1.0

- Initial Summit design system and interactive Playground.
