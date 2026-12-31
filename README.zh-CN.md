<div align="center">
  <img src="assets/logo.svg" width="96" alt="PopNine 标志">
  <h1>PopNine</h1>
  <h3>让你的回忆跃出相框。</h3>
  <p>把 4–12 张照片变成带有立体烤漆相框、破框主体和中央盲盒潮玩的 2.5D 海报。</p>
  <p><b>一键复制提示词</b> · <b>使用自己的 AI</b> · <b>保留本地合成引擎</b></p>
  <p><a href="README.md">English</a> | <b>简体中文</b> | <a href="README.ja.md">日本語</a></p>
  <p><a href="https://zeyushawn.github.io/popnine/"><b>打开 PopNine 展示与提示词指南 ↗</b></a></p>
</div>

<div align="center">
  <img src="assets/introduction.jpg" width="100%" alt="九张输入示例照片合成为 PopNine 立体海报的实际过程">
</div>

## PopNine 是什么？

相比固定九宫格，PopNine 将 4–12 张照片依照视觉重量、细节密度和比例，自适应排列为错落的 Bento 网格。通过主体轮廓、前后遮挡、材质与接触阴影构建裸眼立体错觉，以中央潮玩作为视觉焦点，适用于年度回忆、旅行、城市与山野主题。

公开网页展示示例并提供可自定义、可复制的提示词，不上传照片、不调用大模型、不收费。原有浏览器本地合成引擎和可选模型适配器均保留，供开发者自行运行。

> v0.1 是可运行的 2.5D 图像合成工具，并不是可旋转的真实三维模型或双目立体图。本地模式采用视觉统计与启发式轮廓估计；语义理解和专属生成角色需要配置模型。默认小猫及示例照片为合成演示素材，不是作者的个人照片。

## 使用自己的大模型

1. 打开[效果展示与提示词指南](https://zeyushawn.github.io/popnine/)，选择 4–12 张照片、主题、标题、配色和语言。
2. 一键复制提示词，在支持多张参考图和图片生成的模型中上传原图，并在同一轮对话中粘贴提示词。
3. 生成一张海报，检查照片数量、人物与场景是否准确，再按需修正。不同模型的输入限制、保真度和收费不同；本站只拼接文本，不消耗模型额度。

## 运行原有本地合成工具

克隆项目：

```bash
git clone https://github.com/zeyuShawn/popnine.git
cd popnine
python3 serve.py
```

浏览器访问 **http://127.0.0.1:8765/studio.html**。无需 npm 安装；也可使用 `python3 -m http.server 8765` 运行纯静态离线模式。

1. 上传 4–12 张 JPG、PNG 或 WebP 照片，或先体验示例。
2. 选择主题、中央标题、配色和破框深度。
3. 点击缩略图修正主体轮廓；复杂主体建议手动调整。
4. 预览并下载 2400 × 3200 像素 PNG。

## 功能

| 功能 | 本地模式 | 可选 AI 模式 |
|---|---|---|
| 4–12 图自适应排版、视觉特征 | 支持 | 支持 |
| 立体相框、主体破框、轮廓编辑 | 支持 | 支持 |
| 主题装饰与示例猫 | 支持 | 支持 |
| 照片语义分析与专属角色生图 | 不包含 | 需自配模型 |
| 高清 PNG 导出 | 支持 | 支持 |
| 原图上传外部服务 | 不上传 | 用户主动同意后 |

## 架构

```mermaid
flowchart TD
 A[4–12 张照片] --> B[视觉特征与轮廓估计]
 B --> C[自适应槽位分配]
 B --> D[可编辑主体轮廓]
 C --> E[Canvas 本地合成]
 D --> E
 F[主题、配色、标题] --> E
 A -. 主动授权 .-> G[可选 AI 模型接口]
 G --> C
 G --> D
 G --> H[专属中心角色]
 H --> E
 E --> I[2400 × 3200 PNG]
```

- [技术架构](docs/architecture.md)
- [可选 AI 接口配置](docs/ai.md)
- [图像生成工作流 Skill](skill/SKILL.md)

## 隐私与测试

公开提示词页面不接收照片、不调用 AI 接口。本地合成模式不将你的原始照片上传到服务器，不持久化照片；导出 PNG 不保留原始 EXIF。启动可选 AI 模式后，只有用户主动同意，才将缩小的预览图传给用户配置的视觉模型；模型提供方的数据保留与收费规则由其决定。

```sh
npm test
python -m unittest discover -s tests -p 'test_*.py'
```

浏览器测试需安装 Playwright 和 Chromium，启动本地服务后运行 `python tests/smoke.py`。开发计划：更准确的主体分割、更多潮玩与相框材质、针对原图保真度的评估。

源代码采用 MIT 协议。示例素材说明见 [assets/README.md](assets/README.md)。

**Zeyu Xiang** 制作。欢迎贡献。
