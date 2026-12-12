# UX Atlas · Game UX → Automotive HMI 能力迁移地图 V1.0

[阅读网站](https://wulinjun007.github.io/game-ux-hmi-atlas/) · [能力地图](https://wulinjun007.github.io/game-ux-hmi-atlas/#map) · [项目阅读室](https://wulinjun007.github.io/game-ux-hmi-atlas/#projects) · [证据台账](https://wulinjun007.github.io/game-ux-hmi-atlas/#plan/record)

面向从游戏交互转向汽车座舱 UX 的设计师。23 个游戏场景对应 18 个 HMI 领域。建议先选一个自己能举证的游戏问题，再查车载限制与最小验证方法。所有车载案例均为教学讨论，充电演示使用模拟事件。实际车型和市场需分别审查。本站没有接入车辆，也不收集个人证据。

## 阅读与维护

- 下载仓库后，直接打开 docs/index.html。也可以在仓库目录运行 `python3 -m http.server --bind 127.0.0.1 --directory docs 8080`。无需安装前端依赖。外链需联网。
- GitHub Pages 从 main 分支的 /docs 发布。导航用 URL 片段，场景链接如 `#map/M04` 可直接分享。
- docs/atlas.js 保存原始矩阵。rows 依次存放 ID、场景、游戏问题、游戏设计能力、抽象能力、车载问题、可复用方法、禁用类比、待补知识、作品集、面试、风险、领域、结论、来源编号。保留稳定编号，修改后核对 domains 和反向链接。
- docs/library.js 保存场景问题、专题、GitHub 阅读笔记和异常用例。questions 和 rows 按顺序对应，notes 和 rank 按顺序对应。更新排行榜时同时检查精选索引、日期、总数、笔记和链接。不要插入未转义的外部输入。
- 原版资料记录为 2026-09-07。2026-12-13 补充专题与 GitHub 调研，按 `topic:android-automotive fork:false` 检索，149 项中按星标降序取前 20，同分保留 API 顺序。该分组对 Android 生态有偏向。另附 6 个跨领域项目。引用及适用范围见[全球资料](https://wulinjun007.github.io/game-ux-hmi-atlas/#library)。
- 每月复核引用和项目变更。个人证明材料用 CSV 本地记录，勿提交到公开仓库。上线前检查 23 项字段、18 项筛选、导航、异常状态、移动端、键盘和导出。
- 主页手柄与方向盘为生成式概念插图。界面使用 Lucide 图标，许可见 [LUCIDE-LICENSE.txt](LUCIDE-LICENSE.txt)。第三方项目各自保留权利。
