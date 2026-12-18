# AI 产品作品集

[打开作品集](https://wangaurora27.github.io/ai-product-lab/) · [RASTER](https://wangaurora27.github.io/ai-product-lab/raster/) · [化学科研 Copilot](https://wangaurora27.github.io/ai-product-lab/copilot/)

## RASTER · 企业研究工作台

**© 2026 王炜哲 · RASTER 为闭源软件，保留所有权利。** 欢迎在线体验，原创代码未开放授权。[查看完整声明](raster/NOTICE.txt)

打开原版研究工作台，在内置企业目录中检索方向、比较候选公司、保存材料并导出研究稿。试试「低空经济」或「跨境支付」，点击 Skyways 或 Verto 查看十二项分析与资料出处。

GitHub Pages 使用 RASTER 2.2 的浏览器本地存储版本，检索基于内置目录快照和研究样例。操作保存在当前浏览器，不提供云同步、实时新闻和模型 API。请勿导入私密材料。也可查看[访谈提纲案例](https://wangaurora27.github.io/ai-product-lab/raster/interview.html)。

## 化学科研 Copilot · 文献与数据助手

在文献库中查看样例论文，切换到问答并使用示例问题，沿引用返回原文。还可以查看综述、实验数据和工具界面。

公开演示使用预置结果，论文及数据仅作界面演示。完整版本在本地运行，包含文献解析、数据抽取和带出处的问答。

## 运行方式

两个演示均为静态网页，无需登录或配置模型密钥。在仓库根目录运行 `python3 -m http.server 8000 --bind 127.0.0.1` 后，访问 http://127.0.0.1:8000/ 即可预览。
