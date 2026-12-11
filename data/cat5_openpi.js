window.NOTE_MODULES = window.NOTE_MODULES || [];
window.NOTE_MODULES.push({
  "id": "cat_exp",
  "name": "5. 个人工程复现与实验记录",
  "collapsed": true,
  "notes": [
    {
      "id": "exp_openpi",
      "title": "1. OpenPI π₀.5 LIBERO 微调（17% → 72%）",
      "content": "# 1. OpenPI $\\pi_{0.5}$ LIBERO 全参微调复盘\n\n* **代码仓库**：`Lzk950/openpi-libero-vit-expert-open`\n* **硬件环境**：单卡 NVIDIA RTX 4090D\n* **核心排障链路**：\n  1. **初始基线（17%）**：沿用官方 LoRA 脚本微调时，SigLIP ViT 视觉编码器默认冻结，仿真场景视觉特征分布漂移无法适配。\n  2. **架构与显存破局**：解冻 ViT + Action Expert 开启全参微调，使用 **`bfloat16`** 混合精度，在不缩减 Batch Size 的前提下消除 OOM。\n  3. **统计显著性评估**：搭建 `5 个 Checkpoint × 2 种 Replan 频率` 评估矩阵，成功率从 **17%** 稳定提升至 **72%**。\n"
    },
    {
      "id": "exp_dit",
      "title": "2. 从零实现 Flow Matching & DiT（1300 行 PyTorch）",
      "content": "# 2. `diffusion-from-scratch` 从零实现复盘\n\n* **代码仓库**：`Lzk950/diffusion-from-scratch`\n* **实现范围**：不依赖 `diffusers`，约 1,300 行纯 PyTorch 完整实现 MIT 6.S184 核心链路：\n  - 概率路径（CondOT / 高斯路径）与 ODE / SDE 数值积分器（Euler / Euler-Maruyama）\n  - 2D 环形高斯分布 CPU 55 秒快速验证\n  - 37M 参数条件 **DiT**（AdaLN-Zero）+ **Classifier-Free Guidance (CFG)** 验证，RTX 4090D 上 33 分钟完成 MNIST 训练。\n"
    }
  ]
});
