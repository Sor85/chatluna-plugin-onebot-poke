# scripts 说明

适用范围：`scripts/`。同时遵守根 `../AGENTS.md`。

- 源码目录无依赖，开发入口用 `node` 直接执行，不经 Yarn 启动。`build-client.mjs` 由 `dev.mjs` 在副本 workspace 执行，使用宿主构建助手，不在源码目录执行。
- 开发用 `dev.mjs` 同步到 `--mirror` 指定的 v2 副本，沿用目录归属标记与符号链接检查。
