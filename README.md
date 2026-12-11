# 具身智能 & VLA 个人笔记库

模块化静态网站，**本地双击 `index.html` 直接秒开**，也可 1 分钟免费部署到 **GitHub Pages**（手机添加到主屏幕即独立 App）。

## 目录结构
- `index.html`：极轻量外壳（零阻塞渲染、异步 KaTeX、亮/暗主题、手机抽屉目录、编辑/分屏/搜索/合并导入 JSON）
- `data/cat1_vlm_vla.js`：VLM & VLA 端到端全链路（全景总图、Step 1 ViT 6 步形状 + `3→1024` 卷积核、Step 2 CLIP vs SigLIP 两种损失、Step 3 Projector、原版 Step 4A Transformer 7 大站、原版 Step 4B LLM 7 大卡点、Step 5–6）
- `data/cat2_rl.js`：强化学习核心主干（MDP → Actor-Critic → SAC）
- `data/cat3_vla_arch.js`：VLA 经典架构演进（ACT → Diffusion Policy → π₀ → π₀.5，含 5 张 SVG 架构图 + PyTorch 代码 + 17%→72% 复盘）
- `data/cat4_mit_6s184.js`：MIT 6.S184 完整无删减版（Ch 0 全景图 + ODE/SDE + Flow Matching/连续性方程/CondOT + Score Matching/Proposition 1/Fokker-Planck + Ch 5 CFG 完整推导与几何图 + Ch 6 DiT 7 大站/AdaLN-Zero SVG/代码 + β-VAE）
- `data/cat5_openpi.js`：OpenPI 与 `diffusion-from-scratch` 个人实验记录

## 3 步部署到 GitHub Pages
1. 在 GitHub 新建一个公开仓库（例如 `embodied-notes`）。
2. 把解压后的 `index.html` 和整个 `data/` 文件夹上传（或 `git push`）到仓库根目录。
3. 打开仓库 `Settings → Pages`，在 **Branch** 选择 `main` / `/ (root)` 点 **Save**。
4. 等 1 分钟，打开生成的 `https://你的用户名.github.io/embodied-notes/`，手机浏览器点「添加到主屏幕」即可像原生 App 一样秒开。
