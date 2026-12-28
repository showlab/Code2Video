<p align="center">
  <a href="https://showlab.github.io/Code2Video/awesome.html"><img src="banner.webp" alt="Awesome Code2Video. Papers, benchmarks and tools for making video with code." width="100%"></a>
</p>

# Awesome Code2Video [![Awesome](https://awesome.re/badge.svg)](https://awesome.re)

**Code2Video** means that a model writes a program and the program draws the video. The result is sharp, exact, editable and repeatable.

This is a hand-picked list of 127 papers, benchmarks and tools, each with one line on what it is for. It lives next to [Code2Video](../README.md), our agent for teaching videos. **[Open the web version, with search and a side menu](https://showlab.github.io/Code2Video/awesome.html)**

## Contents

<table>
<tr><td width="190" valign="top"><b><a href="#papers">Papers</a></b> (61)</td><td width="770" valign="top">How models learn to make video by writing code.<br><sub><a href="#explainers-and-lessons">Explainers and lessons</a> · <a href="#motion-graphics-and-general-video">Motion graphics and general video</a> · <a href="#papers-and-slides-to-video">Papers and slides to video</a> · <a href="#data-videos">Data videos</a> · <a href="#vector-animation">Vector animation</a> · <a href="#3d-scenes-and-worlds-as-code">3D scenes and worlds as code</a> · <a href="#code-that-guides-a-video-model">Code that guides a video model</a> · <a href="#code-as-a-description-of-video">Code as a description of video</a> · <a href="#surveys-and-analysis">Surveys and analysis</a></sub></td></tr>
<tr><td width="190" valign="top"><b><a href="#benchmarks">Benchmarks</a></b> (19)</td><td width="770" valign="top">How good the results are, and how to measure that.<br><sub><a href="#making-a-video-from-a-brief">Making a video from a brief</a> · <a href="#rebuilding-and-editing">Rebuilding and editing</a> · <a href="#3d-and-previsualisation">3D and previsualisation</a></sub></td></tr>
<tr><td width="190" valign="top"><b><a href="#engines">Engines</a></b> (23)</td><td width="770" valign="top">Software that turns a program into moving pictures.<br><sub><a href="#mathematics-and-explainers">Mathematics and explainers</a> · <a href="#web-pages-to-video-files">Web pages to video files</a> · <a href="#drawing-and-motion-libraries">Drawing and motion libraries</a> · <a href="#3d-editing-and-encoding">3D, editing and encoding</a></sub></td></tr>
<tr><td width="190" valign="top"><b><a href="#agents-and-skills">Agents and skills</a></b> (9)</td><td width="770" valign="top">Tools that you can install and use today.<br><sub><a href="#ready-to-use-with-a-coding-agent">Ready to use with a coding agent</a> · <a href="#complete-systems-and-open-models">Complete systems and open models</a></sub></td></tr>
<tr><td width="190" valign="top"><b><a href="#voice-and-type">Voice and type</a></b> (4)</td><td width="770" valign="top">Narration and formulas for your video.</td></tr>
<tr><td width="190" valign="top"><b><a href="#learn-and-look">Learn and look</a></b> (11)</td><td width="770" valign="top">Lessons worth studying, and longer lists.<br><sub><a href="#study-the-best">Study the best</a> · <a href="#other-lists-with-more-papers">Other lists, with more papers</a></sub></td></tr>
</table>

## Papers

How models learn to make video by writing code.

### Explainers and lessons

Agents that teach by writing animation code, mostly in Manim.

<table>
<tr><td width="230" valign="top"><b><a href="https://arxiv.org/abs/2502.19400">TheoremExplainAgent</a></b><br><sub>ACL 2025 · Feb 2025</sub></td><td width="640" valign="top"><i>Towards Video-based Multimodal Explanations for LLM Theorem Understanding</i><br>A planner and a coder write long Manim videos that explain theorems. Comes with TheoremExplainBench.</td><td width="90" valign="top"><a href="https://arxiv.org/abs/2502.19400">Paper</a><br><a href="https://github.com/TIGER-AI-Lab/TheoremExplainAgent">Code</a><br><a href="https://tiger-ai-lab.github.io/TheoremExplainAgent/">Website</a></td></tr>
<tr><td width="230" valign="top"><b><a href="https://arxiv.org/abs/2507.14306">Manimator</a></b><br><sub>arXiv · Jul 2025</sub></td><td width="640" valign="top"><i>Transforming Research Papers into Visual Explanations</i><br>Turns a paper or a prompt into a scene description, then into Manim code.</td><td width="90" valign="top"><a href="https://arxiv.org/abs/2507.14306">Paper</a></td></tr>
<tr><td width="230" valign="top"><b><a href="https://arxiv.org/abs/2510.01174">Code2Video</a></b><br><sub>ICML 2026 · Oct 2025</sub></td><td width="640" valign="top"><i>A Code-centric Paradigm for Educational Video Generation</i><br>Planner, Coder and Critic agents make teaching videos in Manim. Introduces the MMMC benchmark and TeachQuiz.</td><td width="90" valign="top"><a href="https://arxiv.org/abs/2510.01174">Paper</a><br><a href="https://github.com/showlab/Code2Video">Code</a><br><a href="https://showlab.github.io/Code2Video/">Website</a></td></tr>
<tr><td width="230" valign="top"><b><a href="https://arxiv.org/abs/2601.04204">TeachMaster</a></b><br><sub>ACL 2026 · Dec 2025</sub></td><td width="640" valign="top"><i>Generative Teaching via Code</i><br>Teachers direct, agents carry out: a lecture outline becomes a planned, coded and checked video.</td><td width="90" valign="top"><a href="https://arxiv.org/abs/2601.04204">Paper</a><br><a href="https://www.teachmaster.cn/">Website</a></td></tr>
<tr><td width="230" valign="top"><b><a href="https://arxiv.org/abs/2601.13453">PhysicsSolutionAgent</a></b><br><sub>arXiv · Jan 2026</sub></td><td width="640" valign="top"><i>Towards Multimodal Explanations for Numerical Physics Problem Solving</i><br>Solves numerical physics problems in Manim videos of up to six minutes.</td><td width="90" valign="top"><a href="https://arxiv.org/abs/2601.13453">Paper</a></td></tr>
<tr><td width="230" valign="top"><b><a href="https://arxiv.org/abs/2602.11790">LASEV</a></b><br><sub>KDD 2026 · Feb 2026</sub></td><td width="640" valign="top"><i>Beyond End-to-End Video Models: An LLM-Based Multi-Agent System for Educational Video Generation</i><br>An orchestrator with solution, illustration and narration agents, built to make problem-solving videos at scale.</td><td width="90" valign="top"><a href="https://arxiv.org/abs/2602.11790">Paper</a><br><a href="https://robitsg.github.io/LASEV">Website</a></td></tr>
<tr><td width="230" valign="top"><b><a href="https://arxiv.org/abs/2604.05266">LLM2Manim</a></b><br><sub>arXiv · Apr 2026</sub></td><td width="640" valign="top"><i>Pedagogy-Aware AI Generation of STEM Animations</i><br>A pipeline with a human in the loop that follows multimedia learning principles such as segmentation and signalling.</td><td width="90" valign="top"><a href="https://arxiv.org/abs/2604.05266">Paper</a></td></tr>
<tr><td width="230" valign="top"><b><a href="https://arxiv.org/abs/2604.18364">ManimTrainer</a></b><br><sub>arXiv · Apr 2026</sub></td><td width="640" valign="top"><i>Training and Agentic Inference Strategies for LLM-based Manim Animation Generation</i><br>Supervised fine-tuning plus GRPO on code and visual rewards, compared across 17 open models.</td><td width="90" valign="top"><a href="https://arxiv.org/abs/2604.18364">Paper</a></td></tr>
<tr><td width="230" valign="top"><b><a href="https://arxiv.org/abs/2605.16295">ANVIL</a></b><br><sub>arXiv · Apr 2026</sub></td><td width="640" valign="top"><i>Analogies and Videos for Lecturers</i><br>Finds an analogy for a computer science idea, turns it into a screenplay, then into Manim.</td><td width="90" valign="top"><a href="https://arxiv.org/abs/2605.16295">Paper</a></td></tr>
<tr><td width="230" valign="top"><b><a href="https://arxiv.org/abs/2605.12159">ALGOGEN</a></b><br><sub>arXiv · May 2026</sub></td><td width="640" valign="top"><i>Tool-Generated Verifiable Traces for Reliable Algorithm Visualization</i><br>Runs the algorithm first and animates its verified trace, so the picture cannot contradict the program.</td><td width="90" valign="top"><a href="https://arxiv.org/abs/2605.12159">Paper</a></td></tr>
<tr><td width="230" valign="top"><b><a href="https://arxiv.org/abs/2605.15585">OmniManim</a></b><br><sub>arXiv · May 2026</sub></td><td width="640" valign="top"><i>See Before You Code: Learning Visual Priors and Spatial Grounding for Educational Animation Generation</i><br>Plans the layout visually before coding, then repairs what the render shows to be wrong.</td><td width="90" valign="top"><a href="https://arxiv.org/abs/2605.15585">Paper</a></td></tr>
<tr><td width="230" valign="top"><b><a href="https://arxiv.org/abs/2606.30296">ManimAgent</a></b><br><sub>EMNLP 2026 · Jun 2026</sub></td><td width="640" valign="top"><i>Self-Evolving Multimodal Agents for Visual Education</i><br>Remembers what worked and what failed from one animation to the next, with no weight updates.</td><td width="90" valign="top"><a href="https://arxiv.org/abs/2606.30296">Paper</a><br><a href="https://manimagent.github.io/">Website</a></td></tr>
<tr><td width="230" valign="top"><b><a href="https://arxiv.org/abs/2607.18116">SGA</a></b><br><sub>arXiv · Jul 2026</sub></td><td width="640" valign="top"><i>Plug&amp;Play Geometric Verification for Educational Video Synthesis</i><br>A plug-in check that partly executes the code, extracts a scene graph and finds geometric occlusions.</td><td width="90" valign="top"><a href="https://arxiv.org/abs/2607.18116">Paper</a></td></tr>
<tr><td width="230" valign="top"><b><a href="https://arxiv.org/abs/2609.24083">PIVOT</a></b><br><sub>EMNLP 2026 · Sep 2026</sub></td><td width="640" valign="top"><i>From Content Generation to Learning Support: Pedagogy-Guided Generative Video Tutors for STEM Learning</i><br>A video tutor that plans by teaching principles, then tests the learner and addresses misconceptions.</td><td width="90" valign="top"><a href="https://arxiv.org/abs/2609.24083">Paper</a><br><a href="https://github.com/Chloe-mxxxxc/Pedagogy-Guided-Generative-Video-Tutors-for-STEM-Learning">Code</a></td></tr>
<tr><td width="230" valign="top"><b><a href="https://arxiv.org/abs/2610.14495">Reels-RSI</a></b><br><sub>arXiv · Oct 2026</sub></td><td width="640" valign="top"><i>Program-Level Self-Improvement for Code-Rendered Explainer Videos</i><br>Logs every revision of an explainer and distils new rules from it, so the director improves without training.</td><td width="90" valign="top"><a href="https://arxiv.org/abs/2610.14495">Paper</a><br><a href="https://github.com/agentic-loops-x/Reels-RSI">Code</a></td></tr>
<tr><td width="230" valign="top"><b><a href="https://arxiv.org/abs/2611.08294">ManimCode</a></b><br><sub>arXiv · Nov 2026</sub></td><td width="640" valign="top"><i>Learning Visual Self-Correction for Educational Animation</i><br>24,034 render-checked records of drafts, critiques and fixes, used to train one 4B model to correct itself.</td><td width="90" valign="top"><a href="https://arxiv.org/abs/2611.08294">Paper</a><br><a href="https://liang-zhengyang.github.io/manimcode">Website</a></td></tr>
</table>

### Motion graphics and general video

One agent, any kind of video: typography, data, promos, narrated explainers.

<table>
<tr><td width="230" valign="top"><b><a href="https://arxiv.org/abs/2402.06071">Keyframer</a></b><br><sub>arXiv · Feb 2024</sub></td><td width="640" valign="top"><i>Empowering Animation Design using Large Language Models</i><br>A design tool that writes animation code from prompts and lets designers edit the result.</td><td width="90" valign="top"><a href="https://arxiv.org/abs/2402.06071">Paper</a></td></tr>
<tr><td width="230" valign="top"><b><a href="https://arxiv.org/abs/2405.07065">LogoMotion</a></b><br><sub>arXiv · May 2024</sub></td><td width="640" valign="top"><i>Visually-Grounded Code Synthesis for Creating and Editing Animation</i><br>Animates logos with code, then looks at the result and repairs it.</td><td width="90" valign="top"><a href="https://arxiv.org/abs/2405.07065">Paper</a></td></tr>
<tr><td width="230" valign="top"><b><a href="https://arxiv.org/abs/2502.13372">MoVer</a></b><br><sub>SIGGRAPH 2025 · Feb 2025</sub></td><td width="640" valign="top"><i>Motion Verification for Motion Graphics Animations</i><br>A small logic language that checks whether an animation does what the prompt asked for.</td><td width="90" valign="top"><a href="https://arxiv.org/abs/2502.13372">Paper</a><br><a href="https://mover-dsl.github.io">Website</a></td></tr>
<tr><td width="230" valign="top"><b><a href="https://arxiv.org/abs/2504.02361">MG-Gen</a></b><br><sub>arXiv · Apr 2025</sub></td><td width="640" valign="top"><i>Single Image to Motion Graphics Generation</i><br>Splits one image into HTML layers, writes an animation script for each and renders the result.</td><td width="90" valign="top"><a href="https://arxiv.org/abs/2504.02361">Paper</a><br><a href="https://github.com/CyberAgentAILab/MG-GEN">Code</a></td></tr>
<tr><td width="230" valign="top"><b><a href="https://arxiv.org/abs/2611.22967">CodeReel</a></b><br><sub>arXiv · Nov 2026</sub></td><td width="640" valign="top"><i>Accelerating Code-to-Video Agents with Exact Frame Reuse and Blocking-Aware Scheduling</i><br>Measures where coding agents lose time when making films, then reuses frames that have not changed.</td><td width="90" valign="top"><a href="https://arxiv.org/abs/2611.22967">Paper</a></td></tr>
<tr><td width="230" valign="top"><b><a href="https://arxiv.org/abs/2611.34237">VibeVideoAgent</a></b><br><sub>arXiv · Nov 2026</sub></td><td width="640" valign="top"><i>Closing the Perceptual Loop for Code-Driven Video Generation</i><br>Lets a coding agent look at and listen to its drafts during production, without extra training.</td><td width="90" valign="top"><a href="https://arxiv.org/abs/2611.34237">Paper</a></td></tr>
<tr><td width="230" valign="top"><b><a href="https://arxiv.org/abs/2611.40472">EcoVid</a></b><br><sub>arXiv · Nov 2026</sub></td><td width="640" valign="top"><i>Efficient Code to Video with a Token-Saving and Geometry-Aware Agent Harness</i><br>Binds visuals to spoken sentences and checks layout geometry in code, which saves most of the tokens.</td><td width="90" valign="top"><a href="https://arxiv.org/abs/2611.40472">Paper</a><br><a href="https://github.com/yuriYanZeXuan/EcoVid">Code</a></td></tr>
</table>

### Papers and slides to video

From a document to a talk.

<table>
<tr><td width="230" valign="top"><b><a href="https://arxiv.org/abs/2508.09632">Preacher</a></b><br><sub>ICCV 2025 · Aug 2025</sub></td><td width="640" valign="top"><i>Paper-to-Video Agentic System</i><br>Turns a research paper into a structured video abstract.</td><td width="90" valign="top"><a href="https://arxiv.org/abs/2508.09632">Paper</a><br><a href="https://github.com/Gen-Verse/Paper2Video">Code</a></td></tr>
<tr><td width="230" valign="top"><b><a href="https://arxiv.org/abs/2507.04036">PresentAgent</a></b><br><sub>EMNLP 2025 Demo · Jul 2025</sub></td><td width="640" valign="top"><i>Multimodal Agent for Presentation Video Generation</i><br>Turns long documents into narrated presentation videos.</td><td width="90" valign="top"><a href="https://arxiv.org/abs/2507.04036">Paper</a><br><a href="https://github.com/AIGeeksGroup/PresentAgent">Code</a></td></tr>
<tr><td width="230" valign="top"><b><a href="https://arxiv.org/abs/2510.05096">Paper2Video</a></b><br><sub>arXiv · Oct 2025</sub></td><td width="640" valign="top"><i>Automatic Video Generation from Scientific Papers</i><br>Slides, subtitles, speech and a talking presenter from one paper, with a benchmark of 101 papers.</td><td width="90" valign="top"><a href="https://arxiv.org/abs/2510.05096">Paper</a><br><a href="https://github.com/showlab/Paper2Video">Code</a><br><a href="https://showlab.github.io/Paper2Video/">Website</a></td></tr>
<tr><td width="230" valign="top"><b><a href="https://arxiv.org/abs/2612.11425">Code2LiveDeck</a></b><br><sub>arXiv · Dec 2026</sub></td><td width="640" valign="top"><i>Agentic Generation of Dynamic Presentations</i><br>Generates live HTML decks with animation and interaction instead of a fixed video.</td><td width="90" valign="top"><a href="https://arxiv.org/abs/2612.11425">Paper</a><br><a href="https://ruize-ma.github.io/Code2LiveDeck/">Website</a></td></tr>
</table>

### Data videos

Charts that move, with a story and a voice.

<table>
<tr><td width="230" valign="top"><b><a href="https://arxiv.org/abs/2308.04703">Data Player</a></b><br><sub>IEEE VIS 2023 · Aug 2023</sub></td><td width="640" valign="top"><i>Automatic Generation of Data Videos with Narration-Animation Interplay</i><br>Links narration to chart elements and times the animation to the words.</td><td width="90" valign="top"><a href="https://arxiv.org/abs/2308.04703">Paper</a></td></tr>
<tr><td width="230" valign="top"><b><a href="https://arxiv.org/abs/2604.25220">DataReel</a></b><br><sub>arXiv · Apr 2026</sub></td><td width="640" valign="top"><i>Automated Data-Driven Video Story Generation with Animations</i><br>A benchmark for data-driven video stories, with agents that plan, write and check the animation.</td><td width="90" valign="top"><a href="https://arxiv.org/abs/2604.25220">Paper</a></td></tr>
<tr><td width="230" valign="top"><b><a href="https://arxiv.org/abs/2609.33403">DataMagic</a></b><br><sub>IEEE VIS 2026 · Sep 2026</sub></td><td width="640" valign="top"><i>Authoring Data Videos through Declarative Multi-Agent Orchestration</i><br>From a raw table to a narrated chart video through one declarative description.</td><td width="90" valign="top"><a href="https://arxiv.org/abs/2609.33403">Paper</a></td></tr>
</table>

### Vector animation

SVG and Lottie, where the code is the picture.

<table>
<tr><td width="230" valign="top"><b><a href="https://arxiv.org/abs/2512.14336">Vector Prism</a></b><br><sub>arXiv · Dec 2025</sub></td><td width="640" valign="top"><i>Animating Vector Graphics by Stratifying Semantic Structure</i><br>Recovers which shapes belong together in an SVG before animating it.</td><td width="90" valign="top"><a href="https://arxiv.org/abs/2512.14336">Paper</a><br><a href="https://yeolj00.github.io/personal-projects/vector-prism">Website</a></td></tr>
<tr><td width="230" valign="top"><b><a href="https://arxiv.org/abs/2603.02138">OmniLottie</a></b><br><sub>CVPR 2026 · Mar 2026</sub></td><td width="640" valign="top"><i>Generating Vector Animations via Parameterized Lottie Tokens</i><br>A Lottie tokenizer that lets a model write vector animations from text, images or video.</td><td width="90" valign="top"><a href="https://arxiv.org/abs/2603.02138">Paper</a><br><a href="https://openvglab.github.io/OmniLottie/">Website</a></td></tr>
<tr><td width="230" valign="top"><b><a href="https://arxiv.org/abs/2604.11792">LottieGPT</a></b><br><sub>CVPR 2026 · Apr 2026</sub></td><td width="640" valign="top"><i>Tokenizing Vector Animation for Autoregressive Generation</i><br>Generates editable Lottie animations token by token.</td><td width="90" valign="top"><a href="https://arxiv.org/abs/2604.11792">Paper</a><br><a href="https://lottiegpt.github.io/">Website</a></td></tr>
<tr><td width="230" valign="top"><b><a href="https://arxiv.org/abs/2605.01517">VAnim</a></b><br><sub>ICML 2026 · May 2026</sub></td><td width="640" valign="top"><i>Rendering-Aware Sparse State Modeling for Structure-Preserving Vector Animation</i><br>Text to SVG animation as sparse updates to a persistent SVG tree.</td><td width="90" valign="top"><a href="https://arxiv.org/abs/2605.01517">Paper</a><br><a href="https://yukinonooo.github.io/VAnimProject">Website</a></td></tr>
<tr><td width="230" valign="top"><b><a href="https://arxiv.org/abs/2605.30174">LiveSVG</a></b><br><sub>arXiv · May 2026</sub></td><td width="640" valign="top"><i>Zero-Shot SVG Animation via Video Generation</i><br>Goes the other way: a video model supplies the motion and the SVG is fitted to it.</td><td width="90" valign="top"><a href="https://arxiv.org/abs/2605.30174">Paper</a><br><a href="https://matanlevy.com/LiveSVG/">Website</a></td></tr>
</table>

### 3D scenes and worlds as code

Blender, Three.js and simulators driven by language models.

<table>
<tr><td width="230" valign="top"><b><a href="https://arxiv.org/abs/2403.01248">SceneCraft</a></b><br><sub>arXiv · Mar 2024</sub></td><td width="640" valign="top"><i>An LLM Agent for Synthesizing 3D Scene as Blender Code</i><br>Plans a scene graph and writes Blender Python for scenes with up to a hundred assets.</td><td width="90" valign="top"><a href="https://arxiv.org/abs/2403.01248">Paper</a></td></tr>
<tr><td width="230" valign="top"><b><a href="https://arxiv.org/abs/2411.18644">Scene Co-pilot</a></b><br><sub>arXiv · Nov 2024</sub></td><td width="640" valign="top"><i>Procedural Text to Video Generation with Human in the Loop</i><br>Text to video through a procedural Blender scene that a person can still edit.</td><td width="90" valign="top"><a href="https://arxiv.org/abs/2411.18644">Paper</a><br><a href="https://abolfazl-sh.github.io/Scene_co-pilot_site/">Website</a></td></tr>
<tr><td width="230" valign="top"><b><a href="https://arxiv.org/abs/2408.10453">Kubrick</a></b><br><sub>CVPR 2025 Workshop · Aug 2024</sub></td><td width="640" valign="top"><i>Multimodal Agent Collaborations for Synthetic Video Generation</i><br>Director, programmer and reviewer agents make synthetic video in Blender.</td><td width="90" valign="top"><a href="https://arxiv.org/abs/2408.10453">Paper</a></td></tr>
<tr><td width="230" valign="top"><b><a href="https://arxiv.org/abs/2501.12909">FilmAgent</a></b><br><sub>arXiv · Jan 2025</sub></td><td width="640" valign="top"><i>A Multi-Agent Framework for End-to-End Film Automation in Virtual 3D Spaces</i><br>A film crew of agents: script, staging, acting and camera in virtual 3D sets.</td><td width="90" valign="top"><a href="https://arxiv.org/abs/2501.12909">Paper</a><br><a href="https://filmagent.github.io/">Website</a></td></tr>
<tr><td width="230" valign="top"><b><a href="https://arxiv.org/abs/2601.11109">VIGA</a></b><br><sub>arXiv · Jan 2026</sub></td><td width="640" valign="top"><i>Vision-as-Inverse-Graphics Agent via Interleaved Multimodal Reasoning</i><br>Rebuilds an image as an editable program in a code, render, inspect loop.</td><td width="90" valign="top"><a href="https://arxiv.org/abs/2601.11109">Paper</a><br><a href="https://github.com/Fugtemypt123/VIGA">Code</a><br><a href="https://fugtemypt123.github.io/VIGA-website/">Website</a></td></tr>
<tr><td width="230" valign="top"><b><a href="https://arxiv.org/abs/2602.11757">Code2Worlds</a></b><br><sub>arXiv · Feb 2026</sub></td><td width="640" valign="top"><i>Empowering Coding LLMs for 4D World Generation</i><br>Writes simulation code for 4D worlds and refines the motion with a visual critic.</td><td width="90" valign="top"><a href="https://arxiv.org/abs/2602.11757">Paper</a><br><a href="https://github.com/AIGeeksGroup/Code2Worlds">Code</a><br><a href="https://aigeeksgroup.github.io/Code2Worlds">Website</a></td></tr>
<tr><td width="230" valign="top"><b><a href="https://arxiv.org/abs/2607.01766">SimWorlds</a></b><br><sub>arXiv · Jul 2026</sub></td><td width="640" valign="top"><i>A Multi-Agent System for Dynamic 3D Scene Creation</i><br>Liquids, particles and rigid bodies in one Blender scene, written and checked by several agents.</td><td width="90" valign="top"><a href="https://arxiv.org/abs/2607.01766">Paper</a><br><a href="https://dynsimworlds.github.io">Website</a></td></tr>
<tr><td width="230" valign="top"><b><a href="https://arxiv.org/abs/2611.22464">MAVE</a></b><br><sub>arXiv · Nov 2026</sub></td><td width="640" valign="top"><i>Reconstructing Editable 3D Blockouts from Film Shots</i><br>Turns film shots back into editable 3D blockouts.</td><td width="90" valign="top"><a href="https://arxiv.org/abs/2611.22464">Paper</a><br><a href="https://github.com/yfChang-cv/MAVE">Code</a><br><a href="https://yfchang-cv.github.io/MAVE/">Website</a></td></tr>
</table>

### Code that guides a video model

Code fixes layout, physics and cameras. A diffusion model adds the realism.

<table>
<tr><td width="230" valign="top"><b><a href="https://arxiv.org/abs/2311.12631">GPT4Motion</a></b><br><sub>arXiv · Nov 2023</sub></td><td width="640" valign="top"><i>Scripting Physical Motions in Text-to-Video Generation via Blender-Oriented GPT Planning</i><br>An early example: GPT writes Blender scripts whose motion guides a text-to-image model.</td><td width="90" valign="top"><a href="https://arxiv.org/abs/2311.12631">Paper</a></td></tr>
<tr><td width="230" valign="top"><b><a href="https://arxiv.org/abs/2607.27380">VideoCoCo</a></b><br><sub>arXiv · Jul 2026</sub></td><td width="640" valign="top"><i>Code-as-CoT for Physically-Consistent Video Generation via an Agentic Dual-Engine System</i><br>Blender code as a chain of thought: simulate a draft first, then make it photorealistic.</td><td width="90" valign="top"><a href="https://arxiv.org/abs/2607.27380">Paper</a><br><a href="https://github.com/micky-li-hd/VideoCoCo">Code</a></td></tr>
<tr><td width="230" valign="top"><b><a href="https://arxiv.org/abs/2611.09894">Video-Coder</a></b><br><sub>arXiv · Nov 2026</sub></td><td width="640" valign="top"><i>Reinforcing Agentic Coding for Video Generation</i><br>Trains an agent to write a 3D draft video that steers the final generator.</td><td width="90" valign="top"><a href="https://arxiv.org/abs/2611.09894">Paper</a><br><a href="https://github.com/CYWang735/Video-Coder">Code</a><br><a href="https://cywang735.github.io/Video-Coder/">Website</a></td></tr>
<tr><td width="230" valign="top"><b><a href="https://arxiv.org/abs/2611.12411">PhysOPSD</a></b><br><sub>arXiv · Nov 2026</sub></td><td width="640" valign="top"><i>Code as Privilege for Physically Plausible Video Generation</i><br>Uses simulation code as privileged context when training a video model on physics.</td><td width="90" valign="top"><a href="https://arxiv.org/abs/2611.12411">Paper</a><br><a href="https://haroldchen19.github.io/PhysOPSD-site/">Website</a></td></tr>
<tr><td width="230" valign="top"><b><a href="https://arxiv.org/abs/2611.26595">Coda-DaVinci</a></b><br><sub>arXiv · Nov 2026</sub></td><td width="640" valign="top"><i>Reimagining Video Generation with Code2Video</i><br>Controlled experiments on how detailed a 3D draft should be, and how to prompt with it.</td><td width="90" valign="top"><a href="https://arxiv.org/abs/2611.26595">Paper</a><br><a href="https://coda-davinci.github.io/">Website</a></td></tr>
<tr><td width="230" valign="top"><b><a href="https://arxiv.org/abs/2611.38151">VideoRSI</a></b><br><sub>arXiv · Nov 2026</sub></td><td width="640" valign="top"><i>Verifiable Self-Improvement for Code-to-Video Generation</i><br>Checks objects and cameras inside the program, then improves itself on what passes.</td><td width="90" valign="top"><a href="https://arxiv.org/abs/2611.38151">Paper</a><br><a href="https://steller-chen.github.io/VideoRSI/">Website</a></td></tr>
<tr><td width="230" valign="top"><b><a href="https://arxiv.org/abs/2611.39699">CineCoder</a></b><br><sub>arXiv · Nov 2026</sub></td><td width="640" valign="top"><i>Training Visual Coding Agents via Agentic RL for Consistent Multi-Shot Video Generation</i><br>Keeps scenes, objects and characters in code so they stay the same across shots.</td><td width="90" valign="top"><a href="https://arxiv.org/abs/2611.39699">Paper</a></td></tr>
<tr><td width="230" valign="top"><b><a href="https://arxiv.org/abs/2612.25832">WorldMax</a></b><br><sub>arXiv · Dec 2026</sub></td><td width="640" valign="top"><i>Agentic Long Video Generation from a Code World</i><br>Long videos whose shots all come from one persistent code world.</td><td width="90" valign="top"><a href="https://arxiv.org/abs/2612.25832">Paper</a><br><a href="https://github.com/jankinf/WorldMax">Code</a></td></tr>
<tr><td width="230" valign="top"><b><a href="https://arxiv.org/abs/2612.41084">World2Code</a></b><br><sub>arXiv · Dec 2026</sub></td><td width="640" valign="top"><i>Rethinking the Role of Video Diffusion in Code World Models</i><br>Recovers an executable world from a video, then lets code hold the state and video add events.</td><td width="90" valign="top"><a href="https://arxiv.org/abs/2612.41084">Paper</a><br><a href="https://kevinwang363.github.io/World2Code/">Website</a></td></tr>
</table>

### Code as a description of video

What programs can say about motion that captions cannot.

<table>
<tr><td width="230" valign="top"><b><a href="https://arxiv.org/abs/2505.14948">ProgGen</a></b><br><sub>arXiv · May 2025</sub></td><td width="640" valign="top"><i>Programmatic Video Prediction Using Large Language Models</i><br>Predicts the next frames of a video by writing a program for its dynamics.</td><td width="90" valign="top"><a href="https://arxiv.org/abs/2505.14948">Paper</a></td></tr>
<tr><td width="230" valign="top"><b><a href="https://arxiv.org/abs/2512.04221">MoReGen</a></b><br><sub>arXiv · Dec 2025</sub></td><td width="640" valign="top"><i>Multi-Agent Motion-Reasoning Engine for Code-based Text-to-Video Synthesis</i><br>Physics simulators and renderers called from code, for videos that obey Newton.</td><td width="90" valign="top"><a href="https://arxiv.org/abs/2512.04221">Paper</a></td></tr>
<tr><td width="230" valign="top"><b><a href="https://arxiv.org/abs/2602.13294">VisPhyWorld</a></b><br><sub>TMLR 2026 · Feb 2026</sub></td><td width="640" valign="top"><i>Probing Physical Reasoning via Code-Driven Video Reconstruction</i><br>Tests physical reasoning by asking models to rebuild a video as simulator code.</td><td width="90" valign="top"><a href="https://arxiv.org/abs/2602.13294">Paper</a><br><a href="https://github.com/TIGER-AI-Lab/VisPhyWorld">Code</a><br><a href="https://tiger-ai-lab.github.io/VisPhyWorld/">Website</a></td></tr>
<tr><td width="230" valign="top"><b><a href="https://arxiv.org/abs/2606.01538">MPMWorlds</a></b><br><sub>arXiv · Jun 2026</sub></td><td width="640" valign="top"><i>Material-Point-Method Simulations for Inferring and Extrapolating Physical Dynamics</i><br>Compares code generation with video diffusion on material simulations, and where each one fails.</td><td width="90" valign="top"><a href="https://arxiv.org/abs/2606.01538">Paper</a><br><a href="https://zzigak.github.io/mpmworlds/">Website</a></td></tr>
<tr><td width="230" valign="top"><b><a href="https://arxiv.org/abs/2610.37341">CodeCap-Bench</a></b><br><sub>arXiv · Oct 2026</sub></td><td width="640" valign="top"><i>Can Code Serve as a Good Video Caption?</i><br>Asks whether a program can be a better caption than a sentence.</td><td width="90" valign="top"><a href="https://arxiv.org/abs/2610.37341">Paper</a></td></tr>
<tr><td width="230" valign="top"><b><a href="https://arxiv.org/abs/2612.22347">Code-as-VAE</a></b><br><sub>arXiv · Dec 2026</sub></td><td width="640" valign="top"><i>Executable Program Latents for Video Reconstruction</i><br>Encodes real videos as programs that a fixed interpreter plays back.</td><td width="90" valign="top"><a href="https://arxiv.org/abs/2612.22347">Paper</a></td></tr>
</table>

### Surveys and analysis

<table>
<tr><td width="230" valign="top"><b><a href="https://arxiv.org/abs/2610.40191">Video Generation Meets Agent Harness</a></b><br><sub>arXiv · Oct 2026</sub></td><td width="640" valign="top"><i>Agentic Video Generation, Agentic World Modeling and Recursive Self-Improvement</i><br>A report on agentic video generation, world models and self-improvement.</td><td width="90" valign="top"><a href="https://arxiv.org/abs/2610.40191">Paper</a><br><a href="https://agentic-videogen.github.io/">Website</a><br><a href="https://github.com/agentic-videogen/awesome-agentic-videogen">Code</a></td></tr>
<tr><td width="230" valign="top"><b><a href="https://arxiv.org/abs/2612.32296">The Evidence Is Not in the Pixels</a></b><br><sub>arXiv · Nov 2026</sub></td><td width="640" valign="top"><i>Code-Rendered AI Video and the Limits of Artifact-Based Detection and Labeling</i><br>Shows that code-rendered video carries no generator trace, and what that means for detection and labelling.</td><td width="90" valign="top"><a href="https://arxiv.org/abs/2612.32296">Paper</a><br><a href="https://github.com/boryzoo/code-rendered-video-evidence">Code</a></td></tr>
<tr><td width="230" valign="top"><b><a href="https://arxiv.org/abs/2612.02428">Video Models as Generative Renderers</a></b><br><sub>arXiv · Dec 2026</sub></td><td width="640" valign="top"><i>Foundations, Interfaces, Systems, and Beyond</i><br>An 82-page survey of systems that decide the content upstream and let a video model render it.</td><td width="90" valign="top"><a href="https://arxiv.org/abs/2612.02428">Paper</a><br><a href="https://genrender-hub.github.io/">Website</a><br><a href="https://github.com/GenRender-Hub/Awesome-Generative-Renderers">Code</a></td></tr>
</table>

## Benchmarks

How good the results are, and how to measure that.

### Making a video from a brief

<table>
<tr><td width="230" valign="top"><b><a href="https://arxiv.org/abs/2510.01174">MMMC</a></b><br><sub>Code2Video · Oct 2025</sub></td><td width="640" valign="top">117 teaching topics inspired by 3Blue1Brown, scored on knowledge transfer, aesthetics and efficiency.</td><td width="90" valign="top"><a href="https://arxiv.org/abs/2510.01174">Paper</a><br><a href="https://huggingface.co/datasets/YanzheChen/MMMC">Data</a></td></tr>
<tr><td width="230" valign="top"><b><a href="https://arxiv.org/abs/2603.13251">ManiBench</a></b><br><sub>arXiv · Feb 2026</sub></td><td width="640" valign="top"><i>A Benchmark for Testing Visual-Logic Drift and Syntactic Hallucinations in Manim Code Generation</i><br>Tests for invented Manim APIs and for pictures that drift from the intended mathematics.</td><td width="90" valign="top"><a href="https://arxiv.org/abs/2603.13251">Paper</a><br><a href="https://github.com/nabin2004/ManiBench">Code</a><br><a href="https://huggingface.co/datasets/nabin2004/ManiBench">Data</a></td></tr>
<tr><td width="230" valign="top"><b><a href="https://www.heygen.com/research/introducing-code2video-benchmark">HeyGen Code2Video Benchmark</a></b><br><sub>HeyGen Research · Sep 2026</sub></td><td width="640" valign="top">Ranks models on motion design with a judge trained on human side-by-side votes.</td><td width="90" valign="top"><a href="https://www.heygen.com/research/introducing-code2video-benchmark">Website</a></td></tr>
<tr><td width="230" valign="top"><b><a href="https://arxiv.org/abs/2605.19382">PRISM</a></b><br><sub>arXiv · May 2026</sub></td><td width="640" valign="top"><i>A Benchmark for Programmatic Spatial-Temporal Reasoning</i><br>10,372 instruction and code pairs in English and Chinese, scored for execution, layout and motion.</td><td width="90" valign="top"><a href="https://arxiv.org/abs/2605.19382">Paper</a><br><a href="https://github.com/positionprivacy/PRISM">Code</a></td></tr>
<tr><td width="230" valign="top"><b><a href="https://arxiv.org/abs/2610.28416">Code2Video-Compass</a></b><br><sub>arXiv · Oct 2026</sub></td><td width="640" valign="top"><i>A Comprehensive Benchmark for General-Purpose Code-Based Video Generation across T2V, I2V, and V2V</i><br>2,104 tasks from text, images and video in 10 categories.</td><td width="90" valign="top"><a href="https://arxiv.org/abs/2610.28416">Paper</a><br><a href="https://code2video-compass.github.io/">Website</a></td></tr>
<tr><td width="230" valign="top"><b><a href="https://arxiv.org/abs/2610.35864">VibeVideoBench</a></b><br><sub>arXiv · Oct 2026</sub></td><td width="640" valign="top"><i>Evaluating Multimodal Agents on Code-Driven Video Generation</i><br>239 full briefs in English and Chinese. The agent has one hour to deliver a finished video with sound.</td><td width="90" valign="top"><a href="https://arxiv.org/abs/2610.35864">Paper</a><br><a href="https://vibevideobench.github.io/">Website</a></td></tr>
<tr><td width="230" valign="top"><b><a href="https://arxiv.org/abs/2611.39988">FrontierVideo</a></b><br><sub>arXiv · Nov 2026</sub></td><td width="640" valign="top"><i>Benchmarking Coding Agents for Professional Video Production</i><br>100 professional production tasks, checked against the objects inside the submitted project.</td><td width="90" valign="top"><a href="https://arxiv.org/abs/2611.39988">Paper</a><br><a href="https://github.com/FrontierVideo/FrontierVideo">Code</a><br><a href="https://frontiervideo.github.io/">Website</a></td></tr>
<tr><td width="230" valign="top"><b><a href="https://arxiv.org/abs/2612.33372">FrontierAnimation</a></b><br><sub>arXiv · Dec 2026</sub></td><td width="640" valign="top"><i>Benchmarking the Limits of Coding Agents on Complex 2D and 3D Animation Tasks</i><br>115 hard 2D and 3D animation tasks on four rendering stacks, judged on 1,437 yes-or-no criteria.</td><td width="90" valign="top"><a href="https://arxiv.org/abs/2612.33372">Paper</a></td></tr>
</table>

### Rebuilding and editing

<table>
<tr><td width="230" valign="top"><b><a href="https://arxiv.org/abs/2606.28593">Animation2Code</a></b><br><sub>arXiv · Jun 2026</sub></td><td width="640" valign="top"><i>Evaluating Temporal Visual Reasoning in Video-to-Code Generation</i><br>Rebuild 1,069 web animations as code from video alone.</td><td width="90" valign="top"><a href="https://arxiv.org/abs/2606.28593">Paper</a><br><a href="https://anya-ji.github.io/animation2code-website">Website</a></td></tr>
<tr><td width="230" valign="top"><b><a href="https://arxiv.org/abs/2611.09769">AnimWeb-Bench</a></b><br><sub>arXiv · Nov 2026</sub></td><td width="640" valign="top"><i>Benchmarking Animated Webpage Code Generation from Videos</i><br>Rebuild complete animated web pages from a recording.</td><td width="90" valign="top"><a href="https://arxiv.org/abs/2611.09769">Paper</a><br><a href="https://starry1001.github.io/AnimWeb-Bench-website/">Website</a></td></tr>
<tr><td width="230" valign="top"><b><a href="https://arxiv.org/abs/2611.10592">MotionGraphicsBench</a></b><br><sub>arXiv · Nov 2026</sub></td><td width="640" valign="top"><i>Evaluating Motion Graphics Generation with Programmatic Verification</i><br>100 expert-written requests to animate a still SVG, checked by program.</td><td width="90" valign="top"><a href="https://arxiv.org/abs/2611.10592">Paper</a><br><a href="https://motion-graphics-bench.github.io/">Website</a></td></tr>
<tr><td width="230" valign="top"><b><a href="https://arxiv.org/abs/2611.36565">ReelCodeBench</a></b><br><sub>arXiv · Nov 2026</sub></td><td width="640" valign="top"><i>Can Frontier LLMs Edit What They Rebuild?</i><br>Rebuild a motion graphic as code, then edit your own program on request.</td><td width="90" valign="top"><a href="https://arxiv.org/abs/2611.36565">Paper</a><br><a href="https://mrakas.github.io/reelcode">Website</a></td></tr>
<tr><td width="230" valign="top"><b><a href="https://arxiv.org/abs/2611.41298">AVCodeEdit</a></b><br><sub>arXiv · Nov 2026</sub></td><td width="640" valign="top"><i>Benchmarking Coding Agents on Audio-Video Editing</i><br>Editing sound and picture together through code.</td><td width="90" valign="top"><a href="https://arxiv.org/abs/2611.41298">Paper</a><br><a href="https://avcodeedit.github.io">Website</a></td></tr>
</table>

### 3D and previsualisation

<table>
<tr><td width="230" valign="top"><b><a href="https://arxiv.org/abs/2504.01786">BlenderGym</a></b><br><sub>CVPR 2025 · Apr 2025</sub></td><td width="640" valign="top"><i>Benchmarking Foundational Model Systems for Graphics Editing</i><br>Edit a Blender scene with Python until it matches a target.</td><td width="90" valign="top"><a href="https://arxiv.org/abs/2504.01786">Paper</a></td></tr>
<tr><td width="230" valign="top"><b><a href="https://arxiv.org/abs/2610.02205">PROWBench</a></b><br><sub>arXiv · Oct 2026</sub></td><td width="640" valign="top"><i>Do Video Models Render What the Program Specifies?</i><br>Checks whether video models draw the events that a program specifies.</td><td width="90" valign="top"><a href="https://arxiv.org/abs/2610.02205">Paper</a><br><a href="https://alaya-lab.github.io/PROWBench">Website</a></td></tr>
<tr><td width="230" valign="top"><b><a href="https://arxiv.org/abs/2611.16217">WorldDraft</a></b><br><sub>arXiv · Nov 2026</sub></td><td width="640" valign="top"><i>If Code Builds the World, Can Video Models Just Render It?</i><br>432 paired tests of video models as renderers of code-built worlds.</td><td width="90" valign="top"><a href="https://arxiv.org/abs/2611.16217">Paper</a><br><a href="https://haroldchen19.github.io/WorldDraft-site/">Website</a></td></tr>
<tr><td width="230" valign="top"><b><a href="https://arxiv.org/abs/2611.15789">VibePrevisBench</a></b><br><sub>arXiv · Nov 2026</sub></td><td width="640" valign="top"><i>Evaluating Agentic Coding for 4D Scene Generation in Blender</i><br>242 briefs to turn into complete, moving Blender scenes with several shots.</td><td width="90" valign="top"><a href="https://arxiv.org/abs/2611.15789">Paper</a><br><a href="https://vibeprevisbench.github.io/">Website</a></td></tr>
<tr><td width="230" valign="top"><b><a href="https://arxiv.org/abs/2612.02018">PrevisWorld</a></b><br><sub>arXiv · Dec 2026</sub></td><td width="640" valign="top"><i>Benchmarking Agentic Video Creation through Multi-Level 3D Previsualization</i><br>205 tasks that separate the skill of the coding agent from that of the video model behind it.</td><td width="90" valign="top"><a href="https://arxiv.org/abs/2612.02018">Paper</a><br><a href="https://github.com/PrevisWorld/PrevisWorld">Code</a><br><a href="https://previsworld.github.io/">Website</a></td></tr>
<tr><td width="230" valign="top"><b><a href="https://arxiv.org/abs/2612.34255">VS-Code Bench</a></b><br><sub>arXiv · Dec 2026</sub></td><td width="640" valign="top"><i>Evaluating Coding Agents as General-Purpose Visual Problem Solvers</i><br>Coding agents as general visual problem solvers, for images as well as video.</td><td width="90" valign="top"><a href="https://arxiv.org/abs/2612.34255">Paper</a><br><a href="https://github.com/Zed-deZ/VS-Code-Bench">Code</a></td></tr>
</table>

## Engines

Software that turns a program into moving pictures.

### Mathematics and explainers

<table>
<tr><td width="230" valign="top"><b><a href="https://www.manim.community">Manim Community</a></b></td><td width="640" valign="top">The community edition of 3Blue1Brown&#x27;s engine. The usual choice for generated lessons.</td><td width="90" valign="top"><a href="https://github.com/ManimCommunity/manim">Code</a><br><a href="https://www.manim.community">Website</a></td></tr>
<tr><td width="230" valign="top"><b><a href="https://github.com/3b1b/manim">ManimGL</a></b></td><td width="640" valign="top">Grant Sanderson&#x27;s own version, with a fast OpenGL preview.</td><td width="90" valign="top"><a href="https://github.com/3b1b/manim">Code</a></td></tr>
<tr><td width="230" valign="top"><b><a href="https://motion-canvas.io">Motion Canvas</a></b></td><td width="640" valign="top">Explainers in TypeScript, written as generator functions, with a live editor.</td><td width="90" valign="top"><a href="https://github.com/motion-canvas/motion-canvas">Code</a><br><a href="https://motion-canvas.io">Website</a></td></tr>
<tr><td width="230" valign="top"><b><a href="https://docs.makie.org/stable">Makie</a></b></td><td width="640" valign="top">Interactive and animated scientific figures in Julia.</td><td width="90" valign="top"><a href="https://github.com/MakieOrg/Makie.jl">Code</a><br><a href="https://docs.makie.org/stable">Website</a></td></tr>
<tr><td width="230" valign="top"><b><a href="https://juliaanimators.github.io/Javis.jl/stable/">Javis.jl</a></b></td><td width="640" valign="top">Animated drawings in Julia.</td><td width="90" valign="top"><a href="https://github.com/JuliaAnimators/Javis.jl">Code</a><br><a href="https://juliaanimators.github.io/Javis.jl/stable/">Website</a></td></tr>
<tr><td width="230" valign="top"><b><a href="https://reanimate.github.io">Reanimate</a></b></td><td width="640" valign="top">Declarative SVG animation in Haskell.</td><td width="90" valign="top"><a href="https://github.com/reanimate/reanimate">Code</a><br><a href="https://reanimate.github.io">Website</a></td></tr>
<tr><td width="230" valign="top"><b><a href="https://penrose.cs.cmu.edu">Penrose</a></b></td><td width="640" valign="top">Write mathematical notation, get a laid-out diagram.</td><td width="90" valign="top"><a href="https://github.com/penrose/penrose">Code</a><br><a href="https://penrose.cs.cmu.edu">Website</a></td></tr>
<tr><td width="230" valign="top"><b><a href="https://mafs.dev">Mafs</a></b></td><td width="640" valign="top">React components for interactive mathematics.</td><td width="90" valign="top"><a href="https://github.com/stevenpetryk/mafs">Code</a><br><a href="https://mafs.dev">Website</a></td></tr>
</table>

### Web pages to video files

<table>
<tr><td width="230" valign="top"><b><a href="https://www.remotion.dev">Remotion</a></b></td><td width="640" valign="top">Videos as React components. Mature, with its own licence for companies.</td><td width="90" valign="top"><a href="https://github.com/remotion-dev/remotion">Code</a><br><a href="https://www.remotion.dev">Website</a></td></tr>
<tr><td width="230" valign="top"><b><a href="https://hyperframes.studio">HyperFrames</a></b></td><td width="640" valign="top">Write HTML, render video. Designed for coding agents.</td><td width="90" valign="top"><a href="https://github.com/heygen-com/hyperframes">Code</a><br><a href="https://hyperframes.studio">Website</a></td></tr>
<tr><td width="230" valign="top"><b><a href="https://midrender.com/revideo">Revideo</a></b></td><td width="640" valign="top">A fork of Motion Canvas made for rendering without a window.</td><td width="90" valign="top"><a href="https://github.com/midrender/revideo">Code</a><br><a href="https://midrender.com/revideo">Website</a></td></tr>
<tr><td width="230" valign="top"><b><a href="https://www.diffusion.studio/core-rendering-engine">Diffusion Studio Core</a></b></td><td width="640" valign="top">A compositing engine that runs in the browser on WebCodecs.</td><td width="90" valign="top"><a href="https://github.com/diffusionstudio/core">Code</a><br><a href="https://www.diffusion.studio/core-rendering-engine">Website</a></td></tr>
</table>

### Drawing and motion libraries

<table>
<tr><td width="230" valign="top"><b><a href="https://threejs.org">Three.js</a></b></td><td width="640" valign="top">3D for the web. Drew the 3D scenes in our new films.</td><td width="90" valign="top"><a href="https://github.com/mrdoob/three.js">Code</a><br><a href="https://threejs.org">Website</a></td></tr>
<tr><td width="230" valign="top"><b><a href="https://gsap.com">GSAP</a></b></td><td width="640" valign="top">Timelines and easing for anything JavaScript can reach.</td><td width="90" valign="top"><a href="https://github.com/greensock/GSAP">Code</a><br><a href="https://gsap.com">Website</a></td></tr>
<tr><td width="230" valign="top"><b><a href="https://animejs.com">Anime.js</a></b></td><td width="640" valign="top">A light animation engine for the web.</td><td width="90" valign="top"><a href="https://github.com/juliangarnier/anime">Code</a><br><a href="https://animejs.com">Website</a></td></tr>
<tr><td width="230" valign="top"><b><a href="https://d3js.org">D3</a></b></td><td width="640" valign="top">The foundation of moving data graphics.</td><td width="90" valign="top"><a href="https://github.com/d3/d3">Code</a><br><a href="https://d3js.org">Website</a></td></tr>
<tr><td width="230" valign="top"><b><a href="https://p5js.org">p5.js</a></b></td><td width="640" valign="top">Creative coding with a gentle start.</td><td width="90" valign="top"><a href="https://github.com/processing/p5.js">Code</a><br><a href="https://p5js.org">Website</a></td></tr>
<tr><td width="230" valign="top"><b><a href="https://pixijs.com">PixiJS</a></b></td><td width="640" valign="top">Fast 2D on WebGL and WebGPU.</td><td width="90" valign="top"><a href="https://github.com/pixijs/pixijs">Code</a><br><a href="https://pixijs.com">Website</a></td></tr>
<tr><td width="230" valign="top"><b><a href="https://www.theatrejs.com">Theatre.js</a></b></td><td width="640" valign="top">A motion editor on top of code.</td><td width="90" valign="top"><a href="https://github.com/theatre-js/theatre">Code</a><br><a href="https://www.theatrejs.com">Website</a></td></tr>
<tr><td width="230" valign="top"><b><a href="https://lottie.airbnb.tech/">Lottie</a></b></td><td width="640" valign="top">Plays After Effects animations from JSON.</td><td width="90" valign="top"><a href="https://github.com/airbnb/lottie-web">Code</a><br><a href="https://lottie.airbnb.tech/">Website</a></td></tr>
</table>

### 3D, editing and encoding

<table>
<tr><td width="230" valign="top"><b><a href="https://www.blender.org">Blender</a></b></td><td width="640" valign="top">A complete 3D studio with a Python interface to all of it.</td><td width="90" valign="top"><a href="https://github.com/blender/blender">Code</a><br><a href="https://www.blender.org">Website</a></td></tr>
<tr><td width="230" valign="top"><b><a href="https://zulko.github.io/moviepy/">MoviePy</a></b></td><td width="640" valign="top">Cut, join and composite video in Python.</td><td width="90" valign="top"><a href="https://github.com/Zulko/moviepy">Code</a><br><a href="https://zulko.github.io/moviepy/">Website</a></td></tr>
<tr><td width="230" valign="top"><b><a href="https://ffmpeg.org">FFmpeg</a></b></td><td width="640" valign="top">The last step of nearly every pipeline on this page.</td><td width="90" valign="top"><a href="https://github.com/FFmpeg/FFmpeg">Code</a><br><a href="https://ffmpeg.org">Website</a></td></tr>
</table>

## Agents and skills

Tools that you can install and use today.

### Ready to use with a coding agent

<table>
<tr><td width="230" valign="top"><b><a href="https://github.com/remotion-dev/skills">Remotion skills</a></b></td><td width="640" valign="top">Official agent skills for writing good Remotion code.</td><td width="90" valign="top"><a href="https://github.com/remotion-dev/skills">Code</a></td></tr>
<tr><td width="230" valign="top"><b><a href="https://www.skills.sh/adithya-s-k/manim_skill">Manim skill</a></b></td><td width="640" valign="top">Best practices for Manim Community and ManimGL, packaged as agent skills.</td><td width="90" valign="top"><a href="https://github.com/adithya-s-k/manim_skill">Code</a><br><a href="https://www.skills.sh/adithya-s-k/manim_skill">Website</a></td></tr>
<tr><td width="230" valign="top"><b><a href="https://github.com/abhiemj/manim-mcp-server">Manim MCP server</a></b></td><td width="640" valign="top">Runs Manim code from any MCP client and returns the video.</td><td width="90" valign="top"><a href="https://github.com/abhiemj/manim-mcp-server">Code</a></td></tr>
<tr><td width="230" valign="top"><b><a href="https://www.mcp-for-blender.com/">MCP for Blender</a></b></td><td width="640" valign="top">Lets a language model control Blender. A community plugin.</td><td width="90" valign="top"><a href="https://github.com/ahujasid/mcp-for-blender">Code</a><br><a href="https://www.mcp-for-blender.com/">Website</a></td></tr>
</table>

### Complete systems and open models

<table>
<tr><td width="230" valign="top"><b><a href="https://huggingface.co/sensenova/SenseNova-6.8-Code2Video">SenseNova 6.8 Code2Video</a></b></td><td width="640" valign="top">An open 27B model that writes and renders short videos. Weights and trajectories are public.</td><td width="90" valign="top"><a href="https://github.com/OpenSenseNova/SenseNova-6.8-Code2Video">Code</a><br><a href="https://huggingface.co/sensenova/SenseNova-6.8-Code2Video">Website</a></td></tr>
<tr><td width="230" valign="top"><b><a href="https://open-design.ai/motion/">OpenMotion</a></b></td><td width="640" valign="top">An open studio that turns a reference video into editable HTML motion graphics.</td><td width="90" valign="top"><a href="https://github.com/nexu-io/openmotion">Code</a><br><a href="https://open-design.ai/motion/">Website</a></td></tr>
<tr><td width="230" valign="top"><b><a href="https://animo.video/">Generative Manim</a></b></td><td width="640" valign="top">Prompt to Manim video, with an API.</td><td width="90" valign="top"><a href="https://github.com/marcelo-earth/generative-manim">Code</a><br><a href="https://animo.video/">Website</a></td></tr>
<tr><td width="230" valign="top"><b><a href="https://github.com/HarleyCoops/Math-To-Manim">Math-To-Manim</a></b></td><td width="640" valign="top">Text and images to mathematics and physics animations with study notes.</td><td width="90" valign="top"><a href="https://github.com/HarleyCoops/Math-To-Manim">Code</a></td></tr>
<tr><td width="230" valign="top"><b><a href="https://openmontage.video/">OpenMontage</a></b></td><td width="640" valign="top">Agents for a whole production: script, animation, voice and edit.</td><td width="90" valign="top"><a href="https://github.com/OpenMontageInc/OpenMontage">Code</a><br><a href="https://openmontage.video/">Website</a></td></tr>
</table>

## Voice and type

Narration and formulas for your video.

### Narration and formulas

<table>
<tr><td width="230" valign="top"><b><a href="https://huggingface.co/hexgrad/Kokoro-82M">Kokoro</a></b></td><td width="640" valign="top">A small open voice model with word timings. The narrator of our new films.</td><td width="90" valign="top"><a href="https://github.com/hexgrad/kokoro">Code</a><br><a href="https://huggingface.co/hexgrad/Kokoro-82M">Website</a></td></tr>
<tr><td width="230" valign="top"><b><a href="https://github.com/rany2/edge-tts">edge-tts</a></b></td><td width="640" valign="top">Microsoft Edge voices from Python, with subtitles.</td><td width="90" valign="top"><a href="https://github.com/rany2/edge-tts">Code</a></td></tr>
<tr><td width="230" valign="top"><b><a href="https://voiceover.manim.community/en/stable">Manim Voiceover</a></b></td><td width="640" valign="top">Keeps narration and Manim animation in step.</td><td width="90" valign="top"><a href="https://github.com/ManimCommunity/manim-voiceover">Code</a><br><a href="https://voiceover.manim.community/en/stable">Website</a></td></tr>
<tr><td width="230" valign="top"><b><a href="https://www.mathjax.org/">MathJax</a></b></td><td width="640" valign="top">Beautiful formulas in the browser.</td><td width="90" valign="top"><a href="https://github.com/mathjax/MathJax">Code</a><br><a href="https://www.mathjax.org/">Website</a></td></tr>
</table>

## Learn and look

Lessons worth studying, and longer lists.

### Study the best

<table>
<tr><td width="230" valign="top"><b><a href="https://www.3blue1brown.com/">3Blue1Brown</a></b></td><td width="640" valign="top">The lessons that set the standard for this field.</td><td width="90" valign="top"><a href="https://www.3blue1brown.com/">Website</a></td></tr>
<tr><td width="230" valign="top"><b><a href="https://github.com/3b1b/videos">Code behind 3Blue1Brown</a></b></td><td width="640" valign="top">The scenes of the videos themselves.</td><td width="90" valign="top"><a href="https://github.com/3b1b/videos">Code</a></td></tr>
<tr><td width="230" valign="top"><b><a href="https://www.manim.community/awesome/">Awesome Manim</a></b></td><td width="640" valign="top">People who make videos with Manim.</td><td width="90" valign="top"><a href="https://github.com/ManimCommunity/awesome-manim">Code</a><br><a href="https://www.manim.community/awesome/">Website</a></td></tr>
<tr><td width="230" valign="top"><b><a href="https://explorabl.es/">Explorable Explanations</a></b></td><td width="640" valign="top">Things to learn by playing with them.</td><td width="90" valign="top"><a href="https://explorabl.es/">Website</a></td></tr>
<tr><td width="230" valign="top"><b><a href="https://www.redblobgames.com/">Red Blob Games</a></b></td><td width="640" valign="top">Interactive guides to algorithms, a model of clear pictures.</td><td width="90" valign="top"><a href="https://www.redblobgames.com/">Website</a></td></tr>
<tr><td width="230" valign="top"><b><a href="https://thebookofshaders.com/">The Book of Shaders</a></b></td><td width="640" valign="top">Drawing with mathematics, one pixel at a time.</td><td width="90" valign="top"><a href="https://thebookofshaders.com/">Website</a></td></tr>
<tr><td width="230" valign="top"><b><a href="https://natureofcode.com/">The Nature of Code</a></b></td><td width="640" valign="top">Simulating natural motion in p5.js.</td><td width="90" valign="top"><a href="https://natureofcode.com/">Website</a></td></tr>
</table>

### Other lists, with more papers

<table>
<tr><td width="230" valign="top"><b><a href="https://github.com/jqtangust/Awesome-Code2Video">Awesome-Code2Video</a></b></td><td width="640" valign="top">The companion of a survey on paradigms, agents, systems and evaluation. Close to 300 papers.</td><td width="90" valign="top"><a href="https://github.com/jqtangust/Awesome-Code2Video">Code</a></td></tr>
<tr><td width="230" valign="top"><b><a href="https://github.com/boyuh/Awesome-Code2Generation">Awesome-Code2Generation</a></b></td><td width="640" valign="top">Code to image, video and audio.</td><td width="90" valign="top"><a href="https://github.com/boyuh/Awesome-Code2Generation">Code</a></td></tr>
<tr><td width="230" valign="top"><b><a href="https://github.com/zsyverse/awesome-code2video">awesome-code2video by zsyverse</a></b></td><td width="640" valign="top">Papers, benchmarks, models and tools.</td><td width="90" valign="top"><a href="https://github.com/zsyverse/awesome-code2video">Code</a></td></tr>
<tr><td width="230" valign="top"><b><a href="https://github.com/cheercheung/awesome-code2video">awesome-code2video by cheercheung</a></b></td><td width="640" valign="top">A gallery of finished films made with code.</td><td width="90" valign="top"><a href="https://github.com/cheercheung/awesome-code2video">Code</a></td></tr>
</table>

## Contributing

Is something missing or out of date? Open an issue, or send a pull request:

1. Add the entry to [`resources.json`](resources.json). Say in one plain sentence what the work does.
2. Run `python awesome/build.py`. It rewrites this page.

We list work in which code is part of how the video is made, measured or understood.

<sub>Last updated 2026-12-28. This page is generated from `resources.json`; please do not edit it by hand.</sub>
