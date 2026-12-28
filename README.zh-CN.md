# Code2Video: 通过代码生成视频

<p align="right">
  <a href="./README.md">English</a> | <b>简体中文</b>
</p>

<p align="center">
  <b>Code2Video: 以代码为中心的教学视频生成新范式</b>
</p>

<p align="center">
  <a href="https://scholar.google.com.hk/citations?user=9lIMS-EAAAAJ&hl=zh-CN&oi=sra">Yanzhe Chen*</a>,
  <a href="https://qhlin.me/">Kevin Qinghong Lin*</a>,
  <a href="https://scholar.google.com/citations?user=h1-3lSoAAAAJ&hl=en">Mike Zheng Shou</a> <br>
  新加坡国立大学 Show Lab
</p>

<p align="center">
  <a href="https://arxiv.org/abs/2510.01174">📄 Arxiv 论文</a> &nbsp; | &nbsp;
  <a href="https://huggingface.co/papers/2510.01174">🤗 Daily Paper</a> &nbsp; | &nbsp;
  <a href="https://huggingface.co/datasets/YanzheChen/MMMC">🤗 数据集</a> &nbsp; | &nbsp;
  <a href="https://showlab.github.io/Code2Video/">🌐 项目主页</a> &nbsp; | &nbsp;
  <a href="https://x.com/KevinQHLin/status/1974199353695941114">💬 推特 (X)</a>
</p>

<p align="center">
  <a href="https://showlab.github.io/Code2Video/#then-and-now">⏳ 从当时到现在</a> &nbsp; | &nbsp;
  <a href="https://showlab.github.io/Code2Video/#films">🎬 新影片</a> &nbsp; | &nbsp;
  <a href="./awesome/README.md">✨ Awesome Code2Video 资源清单</a>
</p>

## 🔥 更新
- [x] [2026.12.28] 发布[全部由代码画出的新影片](https://showlab.github.io/Code2Video/#films)、[与 2025 年视频的对比](https://showlab.github.io/Code2Video/#then-and-now)，以及精选资源清单 [Awesome Code2Video](./awesome/README.md)，收录相关论文、评测和工具。
- [x] [2026.8.23] Code2Video 的 star 数达到 2000！
- [x] [2026.5.1] Code2Video 被 [ICML 2026](https://icml.cc/) 接收！
- [x] [2025.11.6] 我们优化了 `requirements.txt`，安装时间减少了 80–90%。感谢 [daxiongshu](https://github.com/daxiongshu)！
- [x] [2025.10.11] 近期收到关于 [ICONFINDER](https://www.iconfinder.com/account/applications) 注册问题的反馈，在 [MMMC](https://huggingface.co/datasets/YanzheChen/MMMC/tree/main/assets) 数据集中更新了 Code2Video 自动收集的 icon，作为临时替代方案。
- [x] [2025.10.6] 在 Huggingface 上更新了 [MMMC](https://huggingface.co/datasets/YanzheChen/MMMC) 数据集。
- [x] [2025.10.3] 感谢 @_akhaliq 在 [推特](https://x.com/_akhaliq/status/1974189217304780863)上分享我们的工作！
- [x] [2025.10.2] 我们发布了 [ArXiv](https://arxiv.org/abs/2510.01174)、[代码](https://github.com/showlab/Code2Video)和[数据集](https://huggingface.co/datasets/YanzheChen/MMMC)。
- [x] [2025.9.22] Code2Video 已被 **NeurIPS 2025 Workshop ([DL4C](https://dl4c.github.io/))** 接收。

## ⏳ 从当时到现在

2025 年 10 月，Code2Video 成为 arXiv 上第一篇以此命名的论文：智能体通过写代码，把一个知识点变成一整节课。下面把当时的视频和我们的新影片放在一起，每一对讲的是同一个概念。[在项目主页对比全部主题](https://showlab.github.io/Code2Video/#then-and-now)。

<table>
  <tr><th width="50%">2025 年 10 月<br><sub>Code2Video 智能体，编写 Manim</sub></th><th width="50%">2026 年 12 月<br><sub>Claude Opus 5.6，编写 Canvas 和 Three.js</sub></th></tr>
  <tr><td><img src="assets/then-now/hanoi-2025.webp" width="100%" alt="汉诺塔，2025 年"></td><td><a href="https://showlab.github.io/Code2Video/#hanoi"><img src="assets/then-now/hanoi-2026.webp" width="100%" alt="汉诺塔，2026 年"></a></td></tr>
  <tr><td colspan="2" align="center"><b>汉诺塔</b>：用二进制计数解开谜题</td></tr>
  <tr><td><img src="assets/then-now/curves-2025.webp" width="100%" alt="空间填充曲线，2025 年"></td><td><a href="https://showlab.github.io/Code2Video/#curves"><img src="assets/then-now/curves-2026.webp" width="100%" alt="空间填充曲线，2026 年"></a></td></tr>
  <tr><td colspan="2" align="center"><b>空间填充曲线</b>：曲线一步步变密</td></tr>
  <tr><td><img src="assets/then-now/llm-2025.webp" width="100%" alt="大语言模型，2025 年"></td><td><a href="https://showlab.github.io/Code2Video/#llm"><img src="assets/then-now/llm-2026.webp" width="100%" alt="大语言模型，2026 年"></a></td></tr>
  <tr><td colspan="2" align="center"><b>大语言模型</b>：注意力把一个词和其他词联系起来</td></tr>
</table>

此后这个方向发展很快。图中每个点是[我们的清单](./awesome/README.md)里的一篇论文或一项评测：Code2Video 之前有 16 项，之后有 62 项。

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="awesome/growth-dark.svg">
    <img src="awesome/growth.svg" width="100%" alt="论文与评测数量点图，每半年一列：2025 年初及以前为 2、3、2、6，之后为 8、20、38。Code2Video 发表于 2025 年 10 月。">
  </picture>
</p>

这个名字如今也被用来指代整个方向：[HeyGen Code2Video Benchmark](https://www.heygen.com/research/introducing-code2video-benchmark)、[Code2Video-Compass](https://arxiv.org/abs/2610.28416)、开源模型 [SenseNova 6.8 Code2Video](https://github.com/OpenSenseNova/SenseNova-6.8-Code2Video) 和 [Coda-DaVinci](https://arxiv.org/abs/2611.26595)。

## 🎬 新影片，全部由代码画出

每部影片都是一个程序，每一帧都由它计算得出，所以图形、公式和时间点都是准确的，没有使用视频生成模型。**点击画面即可观看完整影片，带英文旁白、章节和字幕。**

<table>
  <tr>
    <td width="33%" valign="top"><a href="https://showlab.github.io/Code2Video/#hanoi"><img src="assets/films/hanoi.webp" width="100%" alt="汉诺塔动态预览"></a><br><b><a href="https://showlab.github.io/Code2Video/#hanoi">汉诺塔</a></b> · 2:57</td>
    <td width="33%" valign="top"><a href="https://showlab.github.io/Code2Video/#euler"><img src="assets/films/euler.webp" width="100%" alt="欧拉公式动态预览"></a><br><b><a href="https://showlab.github.io/Code2Video/#euler">欧拉公式</a></b> · 2:45</td>
    <td width="33%" valign="top"><a href="https://showlab.github.io/Code2Video/#curves"><img src="assets/films/curves.webp" width="100%" alt="空间填充曲线动态预览"></a><br><b><a href="https://showlab.github.io/Code2Video/#curves">空间填充曲线</a></b> · 2:42</td>
  </tr>
  <tr>
    <td width="33%" valign="top"><a href="https://showlab.github.io/Code2Video/#llm"><img src="assets/films/llm.webp" width="100%" alt="大语言模型动态预览"></a><br><b><a href="https://showlab.github.io/Code2Video/#llm">大语言模型</a></b> · 2:47</td>
    <td width="33%" valign="top"><a href="https://showlab.github.io/Code2Video/#determinant"><img src="assets/films/determinant.webp" width="100%" alt="行列式动态预览"></a><br><b><a href="https://showlab.github.io/Code2Video/#determinant">行列式</a></b> · 2:25</td>
    <td width="33%" valign="top"><a href="https://showlab.github.io/Code2Video/#fourier"><img src="assets/films/fourier.webp" width="100%" alt="纯傅里叶级数动态预览"></a><br><b><a href="https://showlab.github.io/Code2Video/#fourier">纯傅里叶级数</a></b> · 3:07</td>
  </tr>
</table>

<sub>由 Claude Opus 5.6 于 2026 年 12 月编写 HTML Canvas 和 Three.js 代码制作，旁白使用开源语音模型 [Kokoro](https://github.com/hexgrad/kokoro)。</sub>



---

### 目录
- [⏳ 从当时到现在](#-从当时到现在)
- [🎬 新影片](#-新影片全部由代码画出)
- [✨ Awesome Code2Video](./awesome/README.md)
- [🌟 项目总览](#-项目总览)
- [🚀 快速上手](#-快速上手)
  - [1. 环境配置](#1-环境配置)
  - [2. 配置 LLM API 密钥](#2-配置-llm-api-密钥)
  - [3. 运行智能体](#3-运行智能体)
  - [4. 项目结构](#4-项目结构)
- [📊 评测 -- MMMC](#-评测----mmmc)
- [🙏 致谢](#-致谢)
- [📌 引用](#-引用)

---

## 🌟 项目总览

<p align="center">
  <img src="figures/first.png" alt="Overview" width="90%">
</p>

**Code2Video** 是一个**基于智能体、以代码为中心**的框架，能够根据知识点生成高质量的**教学视频**。
与基于像素空间的文生视频模型不同，我们的方法生成可执行的 **Manim 代码**来确保视频的**清晰度、连贯性和可复现性**。

**核心特性**:
- 🎬 **以代码为中心的范式** — 将可执行代码作为统一媒介，同时实现教学视频的时间序列和空间布局组织。
- 🤖 **模块化三智能体设计** — 规划者 (Planner) 负责故事板扩展，编码员 (Coder) 负责可调试代码的合成，鉴赏家 (Critic) 负责通过视觉锚点（Visual Anchor）优化布局，三者协同完成结构化生成。
- 📚 **MMMC 基准** — 用于代码驱动视频生成的基准数据集，涵盖了 117 个受 3Blue1Brown 启发的精选学习主题，横跨多个领域。
- 🧪 **多维度评测** — 从效率、美学和端到端知识传递三个维度进行系统性评估。

---

## 🚀 快速上手

<p align="center">
  <img src="figures/approach.png" alt="Approach" width="85%">
</p>

### 1. 环境配置

```bash
cd src/
pip install -r requirements.txt
```
这里是 Manim Community v0.19.0 的[官方安装指南](https://docs.manim.community/en/stable/installation.html)，以帮助您正确设置环境。

### 2. 配置 LLM API 密钥

请在 `api_config.json` 文件中填入您的 **API key**。

* **LLM API**:
  * 运行 Planner 和 Coder 所需。
  * 使用 **Claude-4-Opus** 可获得最佳的 Manim 代码质量。
  * 使用 **ChatGPT-4.1** 亦具有不错的生成表现。
* **VLM API**:
  * 运行 Critic 所需。
  * 为优化布局和美学，请提供 **Gemini API key**。
  * 使用 **gemini-2.5-pro-preview-05-06** 可获得最佳质量。
* **视觉素材 API**:
  * 为丰富视频内容，请从 [IconFinder](https://www.iconfinder.com/account/applications) 获取并设置 `ICONFINDER_API_KEY`。

### 3. 运行智能体

提供了两种 Shell 脚本，用于不同的生成模式：

#### (a) 单个主题生成

脚本: `run_agent_single.sh`

从脚本中指定的单个**知识点**生成视频。

```bash
sh run_agent_single.sh --knowledge_point "Linear transformations and matrices"
```

**`run_agent_single.sh` 内部重要参数:**

* `API`: 指定使用的 LLM。
* `FOLDER_PREFIX`: 输出文件夹的前缀 (例如, `TEST-single`)。
* `KNOWLEDGE_POINT`: 目标概念，例如 `"Linear transformations and matrices"`。

---

#### (b) 完整基准测试模式

脚本: `run_agent.sh`

运行 `long_video_topics_list.json` 中定义的所有（或部分）学习主题。

```bash
sh run_agent.sh
```

**`run_agent.sh` 内部重要参数:**

* `API`: 指定使用的 LLM。
* `FOLDER_PREFIX`: 输出文件夹的前缀 (例如, `TEST-LIST`)。
* `MAX_CONCEPTS`: 要运行的概念数量 (`-1` 表示全部)。
* `PARALLEL_GROUP_NUM`: 并行运行的组数。

### 4. 项目结构

建议的目录结构如下：
```
src/
│── agent.py
│── run_agent.sh
│── run_agent_single.sh
│── api_config.json
│── ...
│
├── assets/
│   ├── icons/       # 通过 IconFinder API 下载的视觉素材缓存
│   └── reference/   # 参考图像
│
├── json_files/      # 基于 JSON 的主题列表及元数据
├── prompts/         # 用于 LLM 调用的提示模板
├── CASES/           # 生成的案例，按 FOLDER_PREFIX 组织
│   └── TEST-LIST/   # 示例：多主题生成结果
│   └── TEST-single/ # 示例：单主题生成结果
```

---

## 📊 评测 -- MMMC

从以下**三个互补的维度**进行评测：

1. **知识传递 (TeachQuiz)**
   ```bash
   python3 eval_TQ.py
   ```

2. **美学质量 (AES)**
   ```bash
   python3 eval_AES.py
   ```

3. **效率指标 (EFF)**
   * Token 使用量
   * 执行时间

👉 更多数据和评测脚本请见：
[HuggingFace: MMMC 基准](https://huggingface.co/datasets/YanzheChen/MMMC)

---

## 🙏 致谢

* 视频数据来源于 **[3Blue1Brown 官方课程](https://www.3blue1brown.com/#lessons)**。
  这些视频代表了教学视频在清晰度和美学设计上的最高标准，并为我们的评测指标提供了参考。
* 感谢 **Show Lab @ NUS** 所有成员的支持！
* 本项目得益于 **Manim 社区**和 AI 研究生态系统的开源贡献。
* 高质量的视觉素材（图标）由 **[IconFinder](https://www.iconfinder.com/)** 和 **[Icons8](https://icons8.com/icons)** 提供，用于丰富教学视频内容。

---

## 📌 引用

如果我们的工作对您有帮助，欢迎引用我们的工作：

```bibtex
@misc{code2video,
      title={Code2Video: A Code-centric Paradigm for Educational Video Generation},
      author={Yanzhe Chen and Kevin Qinghong Lin and Mike Zheng Shou},
      year={2025},
      eprint={2510.01174},
      archivePrefix={arXiv},
      primaryClass={cs.CV},
      url={[https://arxiv.org/abs/2510.01174](https://arxiv.org/abs/2510.01174)},
}
```

如果您喜欢我们的项目，欢迎在 GitHub 上给我们一个 Star ⭐ 以获取最新动态！
[![Star History Chart](https://api.star-history.com/svg?repos=showlab/Code2Video&type=Date)](https://star-history.com/#showlab/Code2Video&Date)
