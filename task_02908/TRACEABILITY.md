# 需求与核验路径
以下 src 在 03_reference/ 内，日志与画面在 evidence/。B 为 tests/browser.spec.mjs，N 为 tests/particles.test.mjs。

|编号|实现|复核方法|证据|
|---|---|---|---|
|R1|src/render.js landscape、setup|检查灯影、桥、月、暖色光点|scene0.png|
|R2|src/main.js pause、reset|B 冻结 SVG 后重播，N clock|e2e_log.txt、node_log.txt|
|R3|src/particles.js presets、spawn|B 逐景检查色板、数量与节点|scene0.png 至 scene2.png、e2e_log.txt|
|R4|src/particles.js force，src/main.js target|N vortex，B 同步数拖动对照|node_log.txt、e2e_log.txt|
|R5|src/main.js fields，River.step|B 五项键盘调节，N 风向和寿命|e2e_log.txt、node_log.txt|
|R6|mulberry32、advance|N seed replay 及 clock，B 重设种子和切速|node_log.txt、e2e_log.txt|
|R7|River.pool、setup|N 满池回收，B 计步、统计元素和帧率|node_log.txt、e2e_log.txt|
|R8|index.html、README_RUN.md|B 新浏览器上下文拦截所有非本地请求|console_clean.txt|
