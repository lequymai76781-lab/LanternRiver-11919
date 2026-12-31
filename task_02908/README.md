# 河灯夜游 · SVG 粒子
B1 Visual Coding / SVG 与动画 / 粒子效果 / 中等 / 02908

![烟火大会](evidence/scene2.png)

**快速体验**　在本目录运行 `python3 -m http.server 8080 --bind 127.0.0.1 --directory 03_reference` 后打开 http://127.0.0.1:8080/ 。Windows 可用 python 替代 python3。无需 npm 或构建。按住拖动改变光点，Shift 反向推开。

1. [原始需求](01_requirement/原始需求.md) 记录数字展厅两轮委托和 R1–R8。
2. [输入素材](02_inputs/design_notes.md) 包含三张 SVG、色表和生成程序。
3. [参考成品](03_reference/README_RUN.md) 包含启动说明、源码和设计变更。
4. [评分表](04_rubric/rubric.md) 逐项判定视觉、交互和量化结果。

[对照表](TRACEABILITY.md) · [授权与来源](SOURCES_LICENSES.md) · [测试记录](evidence/) · [逐文件校验](SHA256SUMS)

发射器、流场、寿命和涡旋驱动 SVG 路径池。交互改变粒子运动，有别于按钮动效、文字排版、引导插画和节日贺卡。作品按模拟展厅需求独立设计。

## 复测
在题包根目录用 Node 22+ 执行 `node --test tests/particles.test.mjs`。浏览器测试还需 Python 3（命令 python3）、Playwright 1.57.0 和 Chromium。在有网络的测试环境执行 `npm install`、`npx playwright install chromium`、`npx playwright test`。已有 Chromium 时可设置 CHROMIUM_PATH 指向其可执行文件，跳过下载浏览器。保持 8921 端口空闲。应用本身只请求本地文件。
浏览器测试会覆盖 evidence 的截图与错误记录，请先在未改动副本执行 `sha256sum -c SHA256SUMS`。浏览器与显示环境会影响截图和帧率。逻辑哈希在同运行环境、相同输入序列内比较。原始测量使用 Linux、Node 24.24.0、Playwright 1.57.0、无头 Chromium 143，外部请求通过路由拦截。
