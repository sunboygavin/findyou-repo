/* ============================================================
   刘俊 · 简历 — AI 核心能力 · 点击展开动画详情
   每张能力卡点击后打开总览弹层：动态能力管线 + 环形能力仪表 + 佐证 + 相关实战链接
   ============================================================ */
(function () {
  'use strict';

  function t(zh, en) { return document.documentElement.lang === 'en' ? en : zh; }

  var DATA = {
    a1: {
      title: ['AI Agent 架构设计', 'AI Agent Architecture'],
      tag: ['从意图到执行的完整决策闭环 —— 不止会调 API，更懂得如何设计推理与协作结构。',
            'A full decision loop from intent to execution — not just calling APIs, but designing the reasoning and collaboration structure itself.'],
      pipeline: [
        ['意图理解', 'Intent Parsing'],
        ['任务规划 CoT', 'Task Planning (CoT)'],
        ['工具调度', 'Tool Calling'],
        ['多 Agent 协作', 'Multi-Agent'],
        ['结果综合', 'Synthesis']
      ],
      meters: [
        ['ReAct 推理', 'ReAct Reasoning', 88],
        ['多 Agent 编排', 'Multi-Agent Orchestration', 82],
        ['Function Calling', 'Function Calling', 90]
      ],
      proof: ['在 <strong>NED</strong> 中落地：感知-决策-执行循环驱动网络设备的自然语言运维，每一步工具调用均可追溯。',
              'Proven in <strong>NED</strong>: a sense-decide-act loop drives natural-language network operations, with every tool call traceable.'],
      cta: ['查看 NED 演示 →', 'View the NED demo →', 'demos/ned-demo.html']
    },
    a2: {
      title: ['大模型应用开发', 'LLM Application Dev'],
      tag: ['围绕检索增强生成构建完整链路 —— 从召回质量到流式体验，每一环都经过调优。',
            'A complete RAG pipeline — from recall quality to streaming UX, every link tuned by hand.'],
      pipeline: [
        ['用户提问', 'User Query'],
        ['Embedding 检索', 'Embedding Search'],
        ['向量库召回', 'Vector Recall'],
        ['Prompt 组装', 'Prompt Assembly'],
        ['流式生成', 'Streaming Output']
      ],
      meters: [
        ['Prompt Engineering', 'Prompt Engineering', 92],
        ['RAG 知识库', 'RAG Knowledge Base', 85],
        ['多模型 API 集成', 'Multi-model API', 90]
      ],
      proof: ['在 <strong>Findyou</strong> 中落地：8 大 AI 数字员工基于 DeepSeek 实现真实流式对话，逐字输出、自然衔接。',
              'Proven in <strong>Findyou</strong>: 8 AI digital employees hold real streaming conversations on DeepSeek, token by token.'],
      cta: ['查看 Findyou 演示 →', 'View the Findyou demo →', 'demos/findyou-demo.html']
    },
    a3: {
      title: ['AIOps 智能运维', 'AIOps'],
      tag: ['把 15 年网络运维经验注入 AI 感知链路 —— 从异常发现到自动处置的最短路径。',
            '15 years of network-ops instinct fused into an AI sensing pipeline — the shortest path from anomaly to resolution.'],
      pipeline: [
        ['指标采集', 'Metric Collection'],
        ['异常检测', 'Anomaly Detection'],
        ['根因定位', 'Root-Cause Analysis'],
        ['预测预警', 'Predictive Alert'],
        ['自动处置', 'Auto-Remediation']
      ],
      meters: [
        ['异常检测', 'Anomaly Detection', 85],
        ['根因分析', 'Root-Cause Analysis', 80],
        ['预测性维护', 'Predictive Maintenance', 75]
      ],
      proof: ['方法论已在 <strong>NED</strong> 的 BGP 隐患排查报告中验证：自动识别零路由接收、邻居抖动等风险并给出处置建议。',
              'Validated in NED\'s BGP risk report: auto-flags zero-route peers, flapping neighbors, and proposes remediation.'],
      cta: ['查看 NED 演示 →', 'View the NED demo →', 'demos/ned-demo.html']
    },
    a4: {
      title: ['模型微调与部署', 'Fine-tuning & Deploy'],
      tag: ['在有限算力下把大模型落地到生产环境 —— 微调、压缩、推理框架三位一体。',
            'Getting LLMs into production under real compute limits — fine-tuning, compression and inference framework as one system.'],
      pipeline: [
        ['数据准备', 'Data Prep'],
        ['LoRA/QLoRA 微调', 'LoRA/QLoRA Tuning'],
        ['量化压缩', 'Quantization'],
        ['推理框架部署', 'Inference Deploy'],
        ['垂直域优化', 'Domain Tuning']
      ],
      meters: [
        ['LoRA / QLoRA', 'LoRA / QLoRA', 75],
        ['量化压缩', 'Quantization', 78],
        ['推理部署 vLLM/Ollama', 'vLLM/Ollama Deploy', 80]
      ],
      proof: ['同一套方法论支撑了 <strong>WhiteBox NE</strong> 的 C 源码级改造 —— 在资源受限的网络设备环境中做工程取舍。',
              'The same discipline underlies <strong>WhiteBox NE</strong>\'s C-level rework — engineering trade-offs under constrained device resources.'],
      cta: ['查看白盒网元演示 →', 'View the WhiteBox NE demo →', 'demos/whitebox-demo.html']
    },
    a5: {
      title: ['AI 产品规划', 'AI Product Strategy'],
      tag: ['从市场洞察到商业化定价的完整产品闭环 —— 用产品思维驾驭 AI 技术。',
            'A full product loop from market insight to pricing — steering AI technology with product thinking.'],
      pipeline: [
        ['市场调研', 'Market Research'],
        ['需求定义', 'Requirements'],
        ['MVP 设计', 'MVP Design'],
        ['灰度迭代', 'Iteration'],
        ['商业化定价', 'Monetization']
      ],
      meters: [
        ['需求分析', 'Requirements Analysis', 90],
        ['MVP 设计', 'MVP Design', 85],
        ['商业化策略', 'Monetization Strategy', 82]
      ],
      proof: ['<strong>Findyou</strong> 从 0 到 1 走完了这一整条链路：8 大角色定位、云端/私有化双轨定价，2 周交付上线。',
              '<strong>Findyou</strong> ran this full loop 0-to-1: 8 role personas, cloud/on-prem dual pricing, shipped in 2 weeks.'],
      cta: ['查看 Findyou 演示 →', 'View the Findyou demo →', 'demos/findyou-demo.html']
    },
    a6: {
      title: ['AI × 通信融合', 'AI × Telecom Fusion'],
      tag: ['独特优势所在 —— 不是懂通信，也不是会用 AI，而是知道该把 AI 精准嵌入网络的哪个环节。',
            'The real edge — not just knowing telecom, not just using AI, but knowing exactly where to embed AI in the network.'],
      pipeline: [
        ['网络知识建模', 'Domain Modeling'],
        ['AI 能力选点', 'Capability Fit'],
        ['嵌入运维环节', 'Embed in Ops'],
        ['效果验证', 'Validation'],
        ['规模化推广', 'Scale Out']
      ],
      meters: [
        ['SDN / NFV', 'SDN / NFV', 90],
        ['AI×网络场景设计', 'AI×Network Design', 88],
        ['落地验证 NED', 'Validated via NED', 95]
      ],
      proof: ['<strong>NED</strong> 与 <strong>WhiteBox NE</strong> 是两次独立验证：AI 原生运维总管 + C 源码级白盒网元，均源于这条融合主线。',
              '<strong>NED</strong> and <strong>WhiteBox NE</strong> are two independent proofs — an AI-native ops director and a C-level white-box NE — both from this fusion thesis.'],
      cta: ['查看 NED 演示 →', 'View the NED demo →', 'demos/ned-demo.html']
    }
  };

  var overlay = document.getElementById('capOverlay');
  if (!overlay) return;
  var modal = overlay.querySelector('.cap-modal');
  var elIx = document.getElementById('cdIx');
  var elTitle = document.getElementById('cdTitle');
  var elTag = document.getElementById('cdTag');
  var elPipeline = document.getElementById('cdPipeline');
  var elMeters = document.getElementById('cdMeters');
  var elProof = document.getElementById('cdProof');
  var elCta = document.getElementById('cdCta');

  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var currentId = null;
  var stepTimer = null;

  function buildPipeline(steps) {
    elPipeline.innerHTML = '';
    steps.forEach(function (s) {
      var d = document.createElement('div');
      d.className = 'cp-step';
      d.innerHTML = '<div class="cp-line"><div class="cp-line-fill"></div></div>' +
        '<div class="cp-node"></div><div class="cp-label">' + t(s[0], s[1]) + '</div>';
      elPipeline.appendChild(d);
    });
  }

  function buildMeters(meters) {
    elMeters.innerHTML = '';
    var R = 24, C = 2 * Math.PI * R;
    meters.forEach(function (m) {
      var pct = m[2];
      var item = document.createElement('div');
      item.className = 'cm-item';
      item.innerHTML =
        '<div class="cm-ring"><svg width="58" height="58" viewBox="0 0 58 58">' +
        '<circle class="track" cx="29" cy="29" r="' + R + '"></circle>' +
        '<circle class="fill" cx="29" cy="29" r="' + R + '" style="stroke-dasharray:' + C.toFixed(1) + ';stroke-dashoffset:' + C.toFixed(1) + '" data-off="' + C.toFixed(1) + '" data-pct="' + pct + '"></circle>' +
        '</svg><div class="cm-pct">' + pct + '%</div></div>' +
        '<div class="cm-name">' + t(m[0], m[1]) + '</div>';
      elMeters.appendChild(item);
    });
  }

  function animateSteps() {
    clearInterval(stepTimer);
    var steps = elPipeline.querySelectorAll('.cp-step');
    var lines = elPipeline.querySelectorAll('.cp-line-fill');
    if (!steps.length) return;
    if (reduce) {
      steps.forEach(function (s) { s.classList.add('on'); });
      lines.forEach(function (l) { l.style.width = '100%'; });
      return;
    }
    var i = -1;
    function step() {
      steps.forEach(function (s, idx) { s.classList.toggle('on', idx <= i); });
      lines.forEach(function (l, idx) { l.style.width = idx <= i ? '100%' : '0%'; });
      i++;
      if (i > steps.length) i = 0;
    }
    step();
    stepTimer = setInterval(step, 900);
  }

  function animateMeters() {
    var rings = elMeters.querySelectorAll('.fill');
    rings.forEach(function (r, idx) {
      var off = parseFloat(r.getAttribute('data-off'));
      var pct = parseFloat(r.getAttribute('data-pct'));
      var target = off * (1 - pct / 100);
      r.style.strokeDashoffset = off; // reset
      setTimeout(function () {
        r.style.strokeDashoffset = target;
      }, reduce ? 0 : 120 + idx * 90);
    });
  }

  function render(id) {
    var d = DATA[id];
    if (!d) return;
    currentId = id;
    elIx.textContent = id.toUpperCase().replace('A', 'A');
    elTitle.textContent = t(d.title[0], d.title[1]);
    elTag.textContent = t(d.tag[0], d.tag[1]);
    buildPipeline(d.pipeline);
    buildMeters(d.meters);
    elProof.innerHTML = t(d.proof[0], d.proof[1]);
    if (d.cta) {
      elCta.textContent = t(d.cta[0], d.cta[1]);
      elCta.href = d.cta[2];
    } else {
      elCta.textContent = ''; elCta.removeAttribute('href');
    }
    requestAnimationFrame(function () {
      animateSteps();
      animateMeters();
    });
  }

  function open(id) {
    render(id);
    overlay.classList.add('open');
    overlay.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    modal.focus && modal.focus();
  }

  function close() {
    overlay.classList.remove('open');
    overlay.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    clearInterval(stepTimer);
  }

  document.querySelectorAll('.cap[data-cap]').forEach(function (card) {
    card.addEventListener('click', function () { open(card.getAttribute('data-cap')); });
    card.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(card.getAttribute('data-cap')); }
    });
  });

  overlay.querySelectorAll('[data-close]').forEach(function (el) {
    el.addEventListener('click', close);
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && overlay.classList.contains('open')) close();
  });

  document.addEventListener('lj:langchange', function () {
    if (overlay.classList.contains('open') && currentId) render(currentId);
  });
})();
