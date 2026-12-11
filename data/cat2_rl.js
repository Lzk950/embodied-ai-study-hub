window.NOTE_MODULES = window.NOTE_MODULES || [];
window.NOTE_MODULES.push({
  "id": "cat_rl",
  "name": "2. 强化学习核心主干（至 SAC）",
  "collapsed": true,
  "notes": [
    {
      "id": "rl_0",
      "title": "0. RL 到 SAC 演进主线（CS285 速查）",
      "content": "# 0. 强化学习核心主线（MDP → Actor-Critic → SAC）\n\n## 一、核心目标与价值函数\n在马尔可夫决策过程 $(S, A, P, R, \\gamma)$ 中，最大化期望折扣回报：\n$$J(\\pi) = \\mathbb{E}_{\\tau \\sim \\pi}\\!\\left[\\sum_{t=0}^{\\infty} \\gamma^t r(s_t, a_t)\\right]$$\n* **状态价值**：$V^\\pi(s) = \\mathbb{E}_{a\\sim \\pi}[Q^\\pi(s,a)]$\n* **动作价值**：$Q^\\pi(s,a) = r(s,a) + \\gamma \\mathbb{E}_{s'\\sim P}[V^\\pi(s')]$\n* **优势函数**：$A^\\pi(s,a) = Q^\\pi(s,a) - V^\\pi(s)$（衡量动作 $a$ 比平均水平好多少，大幅降方差）\n\n---\n\n## 二、Policy Gradient 与 Actor-Critic\n1. **REINFORCE 策略梯度**：\n   $$\\nabla_\\theta J(\\theta) = \\mathbb{E}\\!\\left[\\sum_t \\nabla_\\theta \\log \\pi_\\theta(a_t|s_t) \\cdot \\hat{A}_t\\right]$$\n2. **Actor-Critic**：用神经网络 $V_\\phi(s)$（Critic）估计基线并计算 TD 误差 $\\delta_t = r_t + \\gamma V_\\phi(s_{t+1}) - V_\\phi(s_t)$，指导策略网络 $\\pi_\\theta$（Actor）更新。\n\n---\n\n## 三、SAC（Soft Actor-Critic）核心公式\nSAC 是连续控制（机器人仿真/真机 RL）的黄金标准，核心是**最大熵 RL**（在拿高分的同时保持策略尽量随机以鼓励探索）：\n$$J(\\pi) = \\sum_{t} \\mathbb{E}_{(s_t, a_t)\\sim \\rho_\\pi}\\!\\big[r(s_t, a_t) + \\alpha \\mathcal{H}(\\pi(\\cdot|s_t))\\big]$$\n\n1. **双 Q 网络（Clipped Double-Q）缓解高估**：\n   $$y = r + \\gamma \\left(\\min_{i=1,2} Q_{\\bar{\\phi}_i}(s', a') - \\alpha \\log \\pi_\\theta(a'|s')\\right), \\quad a' \\sim \\pi_\\theta(\\cdot|s')$$\n2. **重参数化更新 Actor**：$a_\\theta(s, \\epsilon) = \\tanh(\\mu_\\theta(s) + \\sigma_\\theta(s) \\odot \\epsilon)$，最小化：\n   $$J_\\pi(\\theta) = \\mathbb{E}_{s\\sim\\mathcal{D}, \\epsilon\\sim\\mathcal{N}}\\!\\left[\\alpha \\log \\pi_\\theta(a_\\theta|s) - \\min_{i=1,2} Q_{\\phi_i}(s, a_\\theta)\\right]$$\n3. **自动温度调节 $\\alpha$**：最小化 $J(\\alpha) = \\mathbb{E}[-\\alpha(\\log \\pi_\\theta(a|s) + \\bar{\\mathcal{H}})]$，其中目标熵通常设为 $\\bar{\\mathcal{H}} = -\\dim(\\mathcal{A})$。\n"
    }
  ]
});
