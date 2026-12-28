
# Code2Video: Video Generation via Code

<p align="right">
  <b>English</b> | <a href="./README.zh-CN.md">简体中文</a>
</p>

<p align="center">
  <b>Code2Video: A Code-centric Paradigm for Educational Video Generation</b>
<br>
以代码为中心的教学视频生成新范式
</p>

<p align="center">
  <a href="https://chenyanzhe.page/">Yanzhe Chen*</a>,
  <a href="https://qhlin.me/">Kevin Qinghong Lin*</a>,
  <a href="https://scholar.google.com/citations?user=h1-3lSoAAAAJ&hl=en">Mike Zheng Shou</a> <br>
  Show Lab @ National University of Singapore
</p>


<p align="center">
  <a href="https://arxiv.org/abs/2510.01174">📄 Paper</a> &nbsp; | &nbsp;
  <a href="https://huggingface.co/papers/2510.01174">🤗 Daily Paper</a> &nbsp; | &nbsp;
  <a href="https://huggingface.co/datasets/YanzheChen/MMMC">🤗 Dataset</a> &nbsp; | &nbsp;
  <a href="https://showlab.github.io/Code2Video/">🌐 Project Website</a> &nbsp; | &nbsp;
  <a href="https://x.com/KevinQHLin/status/1974199353695941114">💬 X (Twitter)</a>
</p>

<p align="center">
  <a href="https://showlab.github.io/Code2Video/#then-and-now">⏳ Then and Now</a> &nbsp; | &nbsp;
  <a href="https://showlab.github.io/Code2Video/#films">🎬 New Films</a> &nbsp; | &nbsp;
  <a href="./awesome/README.md">✨ Awesome Code2Video</a>
</p>

## ⏳ Then and Now

In October 2025, Code2Video was the first paper on arXiv to carry that name. Its agents turned a topic into a whole lesson by writing code. Here are their videos beside our new films, each pair on the same idea. [Compare all the lessons on the project page](https://showlab.github.io/Code2Video/#then-and-now).

<table>
  <tr><th width="50%">October 2025<br><sub>Code2Video agents, writing Manim</sub></th><th width="50%">December 2026<br><sub>Claude Opus 5.6, writing Canvas and Three.js</sub></th></tr>
  <tr><td><img src="assets/then-now/hanoi-2025.webp" width="100%" alt="The Tower of Hanoi, 2025"></td><td><a href="https://showlab.github.io/Code2Video/#hanoi"><img src="assets/then-now/hanoi-2026.webp" width="100%" alt="The Tower of Hanoi, 2026"></a></td></tr>
  <tr><td colspan="2" align="center"><b>The Tower of Hanoi</b>: counting in binary solves the puzzle</td></tr>
  <tr><td><img src="assets/then-now/curves-2025.webp" width="100%" alt="Space-filling Curves, 2025"></td><td><a href="https://showlab.github.io/Code2Video/#curves"><img src="assets/then-now/curves-2026.webp" width="100%" alt="Space-filling Curves, 2026"></a></td></tr>
  <tr><td colspan="2" align="center"><b>Space-filling Curves</b>: the curve gets finer step by step</td></tr>
  <tr><td><img src="assets/then-now/llm-2025.webp" width="100%" alt="Large Language Models, 2025"></td><td><a href="https://showlab.github.io/Code2Video/#llm"><img src="assets/then-now/llm-2026.webp" width="100%" alt="Large Language Models, 2026"></a></td></tr>
  <tr><td colspan="2" align="center"><b>Large Language Models</b>: attention links one word to the others</td></tr>
</table>

The field has grown quickly since. Each dot is a paper or a benchmark in [our list](./awesome/README.md): 16 came before Code2Video and 62 after it. The list is our own selection, not a full count.

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="awesome/growth-dark.svg">
    <img src="awesome/growth.svg" width="100%" alt="Dot chart of papers and benchmarks per half year: 2, 3, 2 and 6 up to early 2025, then 8, 20 and 38. Code2Video appeared in October 2025.">
  </picture>
</p>

Others now use the name for the whole approach: the [HeyGen Code2Video Benchmark](https://www.heygen.com/research/introducing-code2video-benchmark), [Code2Video-Compass](https://arxiv.org/abs/2610.28416), the open model [SenseNova 6.8 Code2Video](https://github.com/OpenSenseNova/SenseNova-6.8-Code2Video) and [Coda-DaVinci](https://arxiv.org/abs/2611.26595).

## 🎬 New Films, Drawn Entirely in Code

Each film is a program that computes every frame, so shapes, formulas and timing are exact. No video model is used. **Click a picture to watch it with sound, chapters and captions.**

<table>
  <tr>
    <td width="33%" valign="top"><a href="https://showlab.github.io/Code2Video/#hanoi"><img src="assets/films/hanoi.webp" width="100%" alt="Animated preview of The Tower of Hanoi"></a><br><b><a href="https://showlab.github.io/Code2Video/#hanoi">The Tower of Hanoi</a></b> · 2:57</td>
    <td width="33%" valign="top"><a href="https://showlab.github.io/Code2Video/#euler"><img src="assets/films/euler.webp" width="100%" alt="Animated preview of Euler’s Formula"></a><br><b><a href="https://showlab.github.io/Code2Video/#euler">Euler’s Formula</a></b> · 2:45</td>
    <td width="33%" valign="top"><a href="https://showlab.github.io/Code2Video/#curves"><img src="assets/films/curves.webp" width="100%" alt="Animated preview of Space-filling Curves"></a><br><b><a href="https://showlab.github.io/Code2Video/#curves">Space-filling Curves</a></b> · 2:42</td>
  </tr>
  <tr>
    <td width="33%" valign="top"><a href="https://showlab.github.io/Code2Video/#llm"><img src="assets/films/llm.webp" width="100%" alt="Animated preview of Large Language Models"></a><br><b><a href="https://showlab.github.io/Code2Video/#llm">Large Language Models</a></b> · 2:47</td>
    <td width="33%" valign="top"><a href="https://showlab.github.io/Code2Video/#determinant"><img src="assets/films/determinant.webp" width="100%" alt="Animated preview of The Determinant"></a><br><b><a href="https://showlab.github.io/Code2Video/#determinant">The Determinant</a></b> · 2:25</td>
    <td width="33%" valign="top"><a href="https://showlab.github.io/Code2Video/#fourier"><img src="assets/films/fourier.webp" width="100%" alt="Animated preview of Pure Fourier Series"></a><br><b><a href="https://showlab.github.io/Code2Video/#fourier">Pure Fourier Series</a></b> · 3:07</td>
  </tr>
</table>

<sub>Made in December 2026 by Claude Opus 5.6, writing HTML Canvas and Three.js. The voice is [Kokoro](https://github.com/hexgrad/kokoro), an open speech model. These films are separate from the paper: they do not use its pipeline and are not part of its experiments.</sub>

## 📄 From the Paper

The demo video of the paper, and a comparison with two video generation models.

https://github.com/user-attachments/assets/d906423f-734a-41c9-b102-b113ad3b3c25



<!-- <p align="center">
<table>
  <thead>
    <tr>
      <th style="text-align: center;">Learning Topic</th>
      <th style="text-align: center;">Veo3</th>
      <th style="text-align: center;">Wan2.2</th>
      <th style="text-align: center;">Code2Video (Ours)</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td style="text-align: center; vertical-align: middle;"><strong>Hanoi Problem</strong></td>
      <td style="text-align: center;">
        <img src="assets/videos/veo/Hanoi.gif">
      </td>
      <td style="text-align: center;">
        <img src="assets/videos/wan/Hanoi.gif">
      </td>
      <td style="text-align: center;">
        <img src="assets/videos/code2video/Hanoi_4K_SpeedUp.gif">
      </td>
    </tr>
    <tr>
      <td style="text-align: center; vertical-align: middle;"><strong>Large Language Model</strong></td>
      <td style="text-align: center;">
        <img src="assets/videos/veo/LLM.gif">
      </td>
      <td style="text-align: center;">
        <img src="assets/videos/wan/LLM.gif">
      </td>
      <td style="text-align: center;">
        <img src="assets/videos/code2video/LLM_speed.gif">
      </td>
    </tr>
    <tr>
      <td style="text-align: center; vertical-align: middle;"><strong>Pure Fourier Series</strong></td>
      <td style="text-align: center;">
        <img src="assets/videos/veo/fourier.gif">
      </td>
      <td style="text-align: center;">
        <img src="assets/videos/wan/fourier.gif">
      </td>
      <td style="text-align: center;">
        <img src="assets/videos/code2video/fourier_speed.gif">
      </td>
    </tr>
    </tbody>
</table>
</p> -->

<p align="center">
<table style="width: 90%; border-collapse: collapse; text-align: center; margin: auto;">
  <thead>
    <tr>
      <th style="text-align: center; padding: 8px;">Learning Topic</th>
      <th style="text-align: center; padding: 8px;">Veo3</th>
      <th style="text-align: center; padding: 8px;">Wan2.2</th>
      <th style="text-align: center; padding: 8px;">Code2Video (Ours)</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td style="text-align: center; vertical-align: middle; font-weight: bold;">Hanoi Problem</td>
      <td>
        <div style="width: 320px; aspect-ratio: 16 / 9; overflow: hidden; margin: auto;">
          <img src="assets/videos/veo/Hanoi.gif" style="width: 100%; height: 100%; object-fit: cover;">
        </div>
      </td>
      <td>
        <div style="width: 320px; aspect-ratio: 16 / 9; overflow: hidden; margin: auto;">
          <img src="assets/videos/wan/Hanoi.gif" style="width: 100%; height: 100%; object-fit: cover;">
        </div>
      </td>
      <td>
        <div style="width: 320px; aspect-ratio: 16 / 9; overflow: hidden; margin: auto;">
          <img src="assets/videos/code2video/Hanoi_4K_SpeedUp.gif" style="width: 100%; height: 100%; object-fit: cover;">
        </div>
      </td>
    </tr>
    <tr>
      <td style="text-align: center; vertical-align: middle; font-weight: bold;">Large Language Model</td>
      <td>
        <div style="width: 320px; aspect-ratio: 16 / 9; overflow: hidden; margin: auto;">
          <img src="assets/videos/veo/LLM.gif" style="width: 100%; height: 100%; object-fit: cover;">
        </div>
      </td>
      <td>
        <div style="width: 320px; aspect-ratio: 16 / 9; overflow: hidden; margin: auto;">
          <img src="assets/videos/wan/LLM.gif" style="width: 100%; height: 100%; object-fit: cover;">
        </div>
      </td>
      <td>
        <div style="width: 320px; aspect-ratio: 16 / 9; overflow: hidden; margin: auto;">
          <img src="assets/videos/code2video/LLM_speed.gif" style="width: 100%; height: 100%; object-fit: cover;">
        </div>
      </td>
    </tr>
    <tr>
      <td style="text-align: center; vertical-align: middle; font-weight: bold;">Pure Fourier Series</td>
      <td>
        <div style="width: 320px; aspect-ratio: 16 / 9; overflow: hidden; margin: auto;">
          <img src="assets/videos/veo/fourier.gif" style="width: 100%; height: 100%; object-fit: cover;">
        </div>
      </td>
      <td>
        <div style="width: 320px; aspect-ratio: 16 / 9; overflow: hidden; margin: auto;">
          <img src="assets/videos/wan/fourier.gif" style="width: 100%; height: 100%; object-fit: cover;">
        </div>
      </td>
      <td>
        <div style="width: 320px; aspect-ratio: 16 / 9; overflow: hidden; margin: auto;">
          <img src="assets/videos/code2video/fourier_speed.gif" style="width: 100%; height: 100%; object-fit: cover;">
        </div>
      </td>
    </tr>
  </tbody>
</table>
</p>

---

## 🔥 Update
**Any contributions are welcome!**

- [x] `2026.12.28` We release [new films](https://showlab.github.io/Code2Video/#films) drawn entirely in code, a [comparison with our 2025 videos](https://showlab.github.io/Code2Video/#then-and-now), and [Awesome Code2Video](./awesome/README.md), a hand-picked list of papers, benchmarks and tools.
- [x] `2026.08.23` Code2Video has reached 2000 stars!
- [x] `2026.05.01` Code2Video has been accepted to [ICML 2026](https://icml.cc/)!
- [x] `2025.11.06` We optimized `requirements.txt`, which resulted in an 80-90% reduction in installation time. Thanks to [daxiongshu](https://github.com/daxiongshu)!
- [x] `2025.10.11` Due to issues on [ICONFINDER](https://www.iconfinder.com/account/applications), we’ve updated Code2Video auto-collected icons at [MMMC](https://huggingface.co/datasets/YanzheChen/MMMC/tree/main/assets) as a temporary alternative.
- [x] `2025.10.06` We have updated the ground truth human-made videos and metadata for the [MMMC](https://huggingface.co/datasets/YanzheChen/MMMC) dataset.
- [x] `2025.10.03` Thanks @_akhaliq for sharing our work on [Twitter](https://x.com/_akhaliq/status/1974189217304780863)!
- [x] `2025.10.02` We release the [arXiv](https://arxiv.org/abs/2510.01174), [code](https://github.com/showlab/Code2Video) and [dataset](https://huggingface.co/datasets/YanzheChen/MMMC) .
- [x] `2025.09.22` Code2Video has been accepted to the **Deep Learning for Code ([DL4C](https://dl4c.github.io/)) Workshop at NeurIPS 2025**.


---

### Table of Contents
- [⏳ Then and Now](#-then-and-now)
- [🎬 New Films](#-new-films-drawn-entirely-in-code)
- [✨ Awesome Code2Video](./awesome/README.md)
- [🌟 Overview](#-overview)
- [🚀 Quick Start: Code2Video](#-try-code2video)
  - [1. Requirements](#1-requirements)
  - [2. Configure LLM API Keys](#2-configure-llm-api-keys)
  - [3. Run Agents](#3-run-agents)
  - [4. Project Organization](#4-project-organization)
- [📊 Evaluation: MMMC](#-evaluation----mmmc)
- [🙏 Acknowledgements](#-acknowledgements)
- [📌 Citation](#-citation)

---

## 🌟 Overview

<p align="center">
  <img src="figures/first.png" alt="Overview" width="90%">
</p>

**Code2Video** is an **agentic, code-centric framework** that generates high-quality **educational videos** from knowledge points.  
Unlike pixel-based text-to-video models, our approach leverages executable **Manim code** to ensure **clarity, coherence, and reproducibility**.

**Key Features**:
- 🎬 **Code-Centric Paradigm** — executable code as the unified medium for both temporal sequencing and spatial organization of educational videos.
- 🤖 **Modular Tri-Agent Design** — Planner (storyboard expansion), Coder (debuggable code synthesis), and Critic (layout refinement with anchors) work together for structured generation.
- 📚 **MMMC Benchmark** — the first benchmark for code-driven video generation, covering 117 curated learning topics inspired by 3Blue1Brown, spanning diverse areas.
- 🧪 **Multi-Dimensional Evaluation** — systematic assessment on efficiency, aesthetics, and end-to-end knowledge transfer.

---

## 🚀 Try Code2Video

<p align="center">
  <img src="figures/approach.png" alt="Approach" width="85%">
</p>

### 1. Requirements

```bash
cd src/
pip install -r requirements.txt
````

Here is the [official installation guide](https://docs.manim.community/en/stable/installation.html) for [Manim Community v0.19.0](https://www.manim.community/), to help everyone correctly set up the environment.

### 2. Configure LLM API Keys

Fill in your **API credentials** in `api_config.json`.

* **LLM API**: 
  * Required for Planner & Coder.
  * Best Manim code quality achieved with **Claude-4-Opus**.
* **VLM API**:
  * Required for Planner Critic.
  * For layout and aesthetics optimization, provide **Gemini API key**.
  * Best quality achieved with **gemini-2.5-pro-preview-05-06**.

* **Visual Assets API**:

  * To enrich videos with icons, set `ICONFINDER_API_KEY` from [IconFinder](https://www.iconfinder.com/account/applications).

### 3. Run Agents

We provide two shell scripts for different generation modes:

#### (a) Any Query

Script: `run_agent_single.sh`

Generates a video from a single **knowledge point** specified in the script.

```bash
sh run_agent_single.sh --knowledge_point "Linear transformations and matrices"
```

**Important parameters inside `run_agent_single.sh`:**

* `API`: specify which LLM to use.
* `FOLDER_PREFIX`: output folder prefix (e.g., `TEST-single`).
* `KNOWLEDGE_POINT`: target concept, e.g. `"Linear transformations and matrices"`.

---

#### (b) Full Benchmark Mode

Script: `run_agent.sh`

Runs all (or a subset of) learning topics defined in `long_video_topics_list.json`.

```bash
sh run_agent.sh
```

**Important parameters inside `run_agent.sh`:**

* `API`: specify which LLM to use.
* `FOLDER_PREFIX`: name prefix for saving output folders (e.g., `TEST-LIST`).
* `MAX_CONCEPTS`: number of concepts to include (`-1` means all).
* `PARALLEL_GROUP_NUM`: number of groups to run in parallel.

### 4. Project Organization

A suggested directory structure:

```
src/
│── agent.py
│── run_agent.sh
│── run_agent_single.sh
│── api_config.json
│── ...
│
├── assets/
│   ├── icons/          #  downloaded visual assets cache via IconFinder API
│   └── reference/      # reference images
│
├── json_files/         # JSON-based topic lists & metadata
├── prompts/            # prompt templates for LLM calls
├── CASES/              # generated cases, organized by FOLDER_PREFIX
│   └── TEST-LIST/      # example multi-topic generation results
│   └── TEST-single/    # example single-topic generation results
```


---

## 📊 Evaluation -- MMMC

We evaluate along **three complementary dimensions**:

1. **Knowledge Transfer (TeachQuiz)**

   ```bash
   python3 eval_TQ.py
   ```

2. **Aesthetic & Structural Quality (AES)**

   ```bash
   python3 eval_AES.py
   ```

3. **Efficiency Metrics (During Video Creating)**

   * Token usage
   * Execution time


👉 More data and evaluation scripts are available at:
[HuggingFace: MMMC Benchmark](https://huggingface.co/datasets/YanzheChen/MMMC)

---

## 🙏 Acknowledgements

* Video data is sourced from the **[3Blue1Brown official lessons](https://www.3blue1brown.com/#lessons)** and **[Grant Sanderson](https://x.com/3blue1brown)**.
  These videos represent the **upper bound of clarity and aesthetics** in educational video design and inform our evaluation metrics.
* We thank all the **Show Lab @ NUS** members for support!
* This project builds upon open-source contributions from **Manim Community** and the broader AI research ecosystem.
* High-quality visual assets (icons) are provided by **[IconFinder](https://www.iconfinder.com/)** and  **[Icons8](https://icons8.com/icons)**, which were used to enrich the educational videos.


---

## 📌 Citation

If you find our work useful, please cite:

```bibtex
@misc{code2video,
      title={Code2Video: A Code-centric Paradigm for Educational Video Generation}, 
      author={Yanzhe Chen and Kevin Qinghong Lin and Mike Zheng Shou},
      year={2025},
      eprint={2510.01174},
      archivePrefix={arXiv},
      primaryClass={cs.CV},
      url={https://arxiv.org/abs/2510.01174}, 
}
```

If you like our project, please give us a star ⭐ on [GitHub](https://github.com/showlab/Code2Video) for the latest update!
[![Star History Chart](https://api.star-history.com/svg?repos=showlab/Code2Video&type=Date)](https://star-history.com/#showlab/Code2Video&Date)
