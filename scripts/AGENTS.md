# scripts 说明

适用范围：`scripts/`。同时遵守根 `../AGENTS.md`；脚本回归测试约定见 `../tests/AGENTS.md`。

- 源码目录无依赖，开发及发布入口用 `node` 直接执行，不经 Yarn 启动。`build-client.mjs` 由 `dev.mjs` 在副本 workspace 执行，使用宿主构建助手，不在源码目录执行。
- 开发和发布都用 `dev.mjs` 同步到 `--mirror` 指定的 v2 副本，沿用目录归属标记与符号链接检查。
- 发布使用 `node scripts/publish.mjs`；`--dry-run` 在 v2 副本执行构建、测试、打包与 npm 演练，但不上传、不创建或推送标签。演练允许未提交状态，便于新仓库验证流程。
- 支持 `--otp=<验证码>`、`--mirror <目录>` 和 `--help`。副本位置与开发脚本一致，也读取 `CHATLUNA_V2_ROOT`；所有输出及失败信息须隐藏 OTP。
- npm 发布阶段在真实交互终端中且未指定 OTP 时继承终端，不把 stdout 接到管道，否则 npm 会跳过浏览器鉴权。显式 `--otp` 仍捕获并脱敏输出；其他构建、Git 和 npm 查询继续捕获输出，保证日志脱敏及 JSON 解析。非交互环境不模拟真实登录或代用户完成鉴权。
- 发布 package.json 中的现有版本，不自动更新版本、安装依赖、提交、创建仓库或推送分支。正式运行前必须已有提交、工作区干净、非 detached HEAD、HEAD 与 origin 同名分支完全一致；本地和远端无同名 Git 标签，npm 已登录且目标版本不存在。
- 正式发布与演练都不检查或停止宿主进程，也不运行 install 或全仓构建，只清理和重建副本中本插件的产物。不另建隔离 workspace：它要复刻宿主根配置，宿主改动构建配置（如 `yakumo.yml` 加载仓库内脚本）就会失败。
- 发布流程：同步到 v2 副本 → 清空副本的 `lib`、`dist`、`tsconfig.tsbuildinfo`（残留 tsbuildinfo 时 tsc 不再生成声明）→ 复用 `dev.mjs check` 定向构建 → `yarn pack` → 解压到独立 package 目录 → 校验包名、版本、入口、声明、客户端清单、README、LICENSE、本地依赖及敏感文件 → 从解压目录执行 `npm publish --ignore-scripts`。拒绝目标包的 prepack/postpack hooks；不可用 npm pack 代替 Yarn pack，也不可直接发布 tgz。
- 稳定版本使用 `latest`；alpha/beta/rc/next 使用对应标签，其他预发布版本使用 `next`。发布后确认 npm 版本列表与目标 dist-tag 都指向预期版本，再给固定的发布提交创建并推送 `v<版本>` 标签。确认失败或发布后 Git 操作失败时明确提示不得盲目重发。
- 构建和打包后重新检查源码及 HEAD；发布包与对应提交必须一致。产物保留在系统临时目录，不进入源码仓库。npm 的预发布生命周期关闭，避免归档里的脚本触发额外操作。
