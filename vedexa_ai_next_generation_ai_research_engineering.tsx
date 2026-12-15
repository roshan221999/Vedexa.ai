import React, { useState, useEffect, useRef, useMemo } from 'react';
import {
  ArrowRight,
  Menu,
  X,
  CheckCircle2,
  ChevronRight,
  MapPin,
  Shield,
  Terminal,
  Cpu,
  Layers,
  Activity,
  Sparkles,
  Lock,
  FileText,
  Compass,
  GitBranch,
  Zap,
  Globe,
  AlertCircle
} from 'lucide-react';

// ============================================================================
// DESIGN SYSTEM & GLOBAL STYLES (Injected for Google Fonts & Custom Motion)
// ============================================================================
const GlobalStyles = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500;600&family=Inter:wght@300;400;500;600;700&family=Space+Grotesk:wght@400;500;600;700&display=swap');

    :root {
      --bg-obsidian: #080A0F;
      --bg-charcoal: #11151D;
      --surface-graphite: #191F2B;
      --accent-electric: #397BFF;
      --accent-deep: #102B60;
      --accent-violet: #7865FF;
      --text-primary: #F5F7FA;
      --text-secondary: #929BAA;
      --border-subtle: rgba(245, 247, 250, 0.08);
    }

    html {
      scroll-behavior: smooth;
      background-color: #080A0F;
      color: #F5F7FA;
      font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
    }

    body {
      background-color: #080A0F;
      color: #F5F7FA;
      overflow-x: hidden;
      -webkit-font-smoothing: antialiased;
      -moz-osx-font-smoothing: grayscale;
    }

    .font-display {
      font-family: 'Space Grotesk', sans-serif;
    }

    .font-mono-tech {
      font-family: 'IBM Plex Mono', monospace;
    }

    .vedexa-grid-bg {
      background-image: 
        linear-gradient(to right, rgba(245, 247, 250, 0.03) 1px, transparent 1px),
        linear-gradient(to bottom, rgba(245, 247, 250, 0.03) 1px, transparent 1px);
      background-size: 48px 48px;
    }

    .vedexa-card {
      background-color: #191F2B;
      border: 1px solid rgba(245, 247, 250, 0.08);
      transition: border-color 0.3s ease, transform 0.3s ease, box-shadow 0.3s ease;
    }

    .vedexa-card:hover {
      border-color: rgba(57, 123, 255, 0.4);
      box-shadow: 0 12px 40px -12px rgba(16, 43, 96, 0.45);
    }

    @keyframes pulseSlow {
      0%, 100% { opacity: 0.35; }
      50% { opacity: 0.9; }
    }

    @keyframes dashFlow {
      to {
        stroke-dashoffset: -40;
      }
    }

    @keyframes fadeInSlide {
      from {
        opacity: 0;
        transform: translateY(14px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }

    .animate-dash-flow {
      stroke-dasharray: 6 6;
      animation: dashFlow 2.4s linear infinite;
    }

    .animate-pulse-slow {
      animation: pulseSlow 4s ease-in-out infinite;
    }

    .page-enter {
      animation: fadeInSlide 0.45s cubic-bezier(0.16, 1, 0.3, 1) forwards;
    }

    .reduced-motion *,
    .reduced-motion *::before,
    .reduced-motion *::after {
      animation-duration: 0.001ms !important;
      animation-iteration-count: 1 !important;
      transition-duration: 0.001ms !important;
      scroll-behavior: auto !important;
    }

    @media (prefers-reduced-motion: reduce) {
      *, *::before, *::after {
        animation-duration: 0.001ms !important;
        animation-iteration-count: 1 !important;
        transition-duration: 0.001ms !important;
      }
    }

    /* Custom subtle scrollbar */
    ::-webkit-scrollbar {
      width: 8px;
      height: 8px;
    }
    ::-webkit-scrollbar-track {
      background: #080A0F;
    }
    ::-webkit-scrollbar-thumb {
      background: #191F2B;
      border-radius: 4px;
    }
    ::-webkit-scrollbar-thumb:hover {
      background: #397BFF;
    }
  `}</style>
);

// ============================================================================
// BRAND LOGO & WORDMARK (Minimal Geometric Lattice Emblem)
// ============================================================================
const VedexaLogo = ({ size = 32, showWordmark = true, className = '' }) => (
  <div className={`inline-flex items-center gap-3 select-none ${className}`}>
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* Outer architectural hexagon lattice */}
      <polygon
        points="20,2 36,11 36,29 20,38 4,29 4,11"
        stroke="#397BFF"
        strokeWidth="1.5"
        strokeOpacity="0.85"
        fill="rgba(16, 43, 96, 0.28)"
      />
      {/* Inner geometric V-lattice & computational axis */}
      <path
        d="M11 12.5L20 28.5L29 12.5"
        stroke="#F5F7FA"
        strokeWidth="2.2"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
      {/* Cross-connectivity vectors */}
      <path
        d="M20 2V12M20 28.5V38M4 11L11 12.5M36 11L29 12.5"
        stroke="#7865FF"
        strokeWidth="1.2"
        strokeOpacity="0.65"
      />
      {/* Precision focal node */}
      <circle cx="20" cy="14" r="2.2" fill="#397BFF" />
      <circle cx="20" cy="28.5" r="1.8" fill="#F5F7FA" />
    </svg>
    {showWordmark && (
      <span className="font-display font-semibold tracking-[0.18em] text-[#F5F7FA] text-lg leading-none">
        VEDE<span className="text-[#397BFF] lowercase font-medium tracking-[0.12em]">x</span>A
      </span>
    )}
  </div>
);

// ============================================================================
// INTERACTIVE 3D NEURAL ARCHITECTURE CANVAS (Hero Background)
// ============================================================================
const NeuralHeroCanvas = ({ reducedMotion }) => {
  const canvasRef = useRef(null);
  const mouseRef = useRef({ x: 0, y: 0, targetX: 0, targetY: 0 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId;
    let width = 0;
    let height = 0;

    // Generate 3D lattice nodes in a structured spherical/octahedral topology
    const NODE_COUNT = 68;
    const nodes = [];
    const goldenRatio = (1 + Math.sqrt(5)) / 2;

    for (let i = 0; i < NODE_COUNT; i++) {
      const theta = (2 * Math.PI * i) / goldenRatio;
      const phi = Math.acos(1 - (2 * (i + 0.5)) / NODE_COUNT);
      const radius = 190 + (i % 3) * 55;
      nodes.push({
        baseX: radius * Math.sin(phi) * Math.cos(theta),
        baseY: radius * Math.sin(phi) * Math.sin(theta),
        baseZ: radius * Math.cos(phi),
        layer: i % 3,
        size: i % 5 === 0 ? 2.8 : 1.6
      });
    }

    // Precompute edges between proximate nodes
    const edges = [];
    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        const dx = nodes[i].baseX - nodes[j].baseX;
        const dy = nodes[i].baseY - nodes[j].baseY;
        const dz = nodes[i].baseZ - nodes[j].baseZ;
        const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);
        if (dist < 135) {
          edges.push({ a: i, b: j, dist });
        }
      }
    }

    // Computational signal pulses traveling along edges
    const pulses = Array.from({ length: 24 }, (_, idx) => ({
      edgeIdx: idx % Math.max(1, edges.length),
      t: Math.random(),
      speed: 0.004 + Math.random() * 0.006,
      color: idx % 3 === 0 ? '#7865FF' : '#397BFF'
    }));

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.parentElement.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const handleMouseMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
      mouseRef.current.targetX = nx * 0.35;
      mouseRef.current.targetY = ny * 0.35;
    };

    window.addEventListener('mousemove', handleMouseMove);

    let angleY = 0.4;
    let angleX = 0.25;

    const renderFrame = () => {
      ctx.clearRect(0, 0, width, height);

      // Volumetric deep-blue obsidian atmospheric glow
      const cx = width * 0.62;
      const cy = height * 0.5;
      const grad = ctx.createRadialGradient(cx, cy, 20, cx, cy, Math.max(width, height) * 0.55);
      grad.addColorStop(0, 'rgba(16, 43, 96, 0.38)');
      grad.addColorStop(0.45, 'rgba(57, 123, 255, 0.07)');
      grad.addColorStop(1, 'rgba(8, 10, 15, 0)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, width, height);

      // Smooth cursor interpolation
      mouseRef.current.x += (mouseRef.current.targetX - mouseRef.current.x) * 0.04;
      mouseRef.current.y += (mouseRef.current.targetY - mouseRef.current.y) * 0.04;

      if (!reducedMotion) {
        angleY += 0.0018;
        angleX += 0.0007;
      }

      const rotY = angleY + mouseRef.current.x;
      const rotX = angleX + mouseRef.current.y;

      const cosY = Math.cos(rotY);
      const sinY = Math.sin(rotY);
      const cosX = Math.cos(rotX);
      const sinX = Math.sin(rotX);

      const fov = 540;
      const centerX = width < 768 ? width * 0.5 : width * 0.64;
      const centerY = height * 0.5;

      // Project 3D nodes to 2D
      const projected = nodes.map((n) => {
        // Rotate Y
        const x1 = n.baseX * cosY - n.baseZ * sinY;
        const z1 = n.baseZ * cosY + n.baseX * sinY;
        // Rotate X
        const y2 = n.baseY * cosX - z1 * sinX;
        const z2 = z1 * cosX + n.baseY * sinX;

        const scale = fov / (fov + z2 + 320);
        return {
          x: centerX + x1 * scale,
          y: centerY + y2 * scale,
          z: z2,
          scale,
          size: n.size,
          layer: n.layer
        };
      });

      // Draw subtle mathematical orbital rings
      ctx.save();
      ctx.strokeStyle = 'rgba(57, 123, 255, 0.1)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.ellipse(centerX, centerY, 240, 86, rotY * 0.25, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.ellipse(centerX, centerY, 290, 120, -rotX * 0.35 + 0.6, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();

      // Draw edges
      ctx.lineWidth = 0.8;
      for (let i = 0; i < edges.length; i++) {
        const e = edges[i];
        const p1 = projected[e.a];
        const p2 = projected[e.b];
        const depthAlpha = Math.max(0.04, Math.min(0.28, ((p1.scale + p2.scale) * 0.5 - 0.55) * 0.55));
        ctx.strokeStyle = `rgba(57, 123, 255, ${depthAlpha})`;
        ctx.beginPath();
        ctx.moveTo(p1.x, p1.y);
        ctx.lineTo(p2.x, p2.y);
        ctx.stroke();
      }

      // Draw flowing computational signal pulses
      for (let i = 0; i < pulses.length; i++) {
        const pulse = pulses[i];
        if (!reducedMotion) {
          pulse.t += pulse.speed;
          if (pulse.t >= 1) {
            pulse.t = 0;
            pulse.edgeIdx = (pulse.edgeIdx + 7) % edges.length;
          }
        }
        const edge = edges[pulse.edgeIdx];
        if (!edge) continue;
        const p1 = projected[edge.a];
        const p2 = projected[edge.b];
        const px = p1.x + (p2.x - p1.x) * pulse.t;
        const py = p1.y + (p2.y - p1.y) * pulse.t;

        ctx.fillStyle = pulse.color;
        ctx.beginPath();
        ctx.arc(px, py, 2.2, 0, Math.PI * 2);
        ctx.fill();
      }

      // Draw projected neural nodes
      for (let i = 0; i < projected.length; i++) {
        const p = projected[i];
        const alpha = Math.max(0.2, Math.min(0.95, (p.scale - 0.45) * 1.4));
        ctx.fillStyle =
          p.layer === 0
            ? `rgba(245, 247, 250, ${alpha})`
            : p.layer === 1
            ? `rgba(57, 123, 255, ${alpha})`
            : `rgba(120, 101, 255, ${alpha * 0.85})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * p.scale, 0, Math.PI * 2);
        ctx.fill();
      }

      if (!reducedMotion) {
        animationFrameId = requestAnimationFrame(renderFrame);
      }
    };

    renderFrame();

    return () => {
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', handleMouseMove);
      if (animationFrameId) cancelAnimationFrame(animationFrameId);
    };
  }, [reducedMotion]);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none"
      aria-label="Interactive 3D neural architecture visualization"
    />
  );
};

// ============================================================================
// DATA: TECHNOLOGY PILLARS, RESEARCH DOMAINS, ENGINEERING STACK, ENTERPRISE
// ============================================================================
const TECHNOLOGY_PILLARS = [
  {
    id: 'foundation-models',
    index: '01',
    title: 'Foundation Models',
    shortDesc: 'Development of specialised large language models and domain-specific AI systems.',
    deepDesc:
      'Vedexa designs and trains proprietary foundation models from first principles, focusing on architectural coherence, domain adaptability, and controlled reasoning behavior rather than relying on opaque third-party APIs.',
    focusAreas: [
      'Proprietary 18B-parameter language model architecture',
      'Domain-specific foundation model specialization',
      'Structured representation learning & alignment methodology'
    ]
  },
  {
    id: 'neural-architecture',
    index: '02',
    title: 'Neural Architecture',
    shortDesc: 'Research and engineering of advanced neural network architectures.',
    deepDesc:
      'We investigate core neural topologies—attention routing, state-space hybrids, parameter efficiency, and compositional modularity—to build architectures that maximize representational capacity per unit of compute.',
    focusAreas: [
      'Attention topology & sparse routing mechanisms',
      'Memory-efficient layer formulations',
      'Modular & extensible network design'
    ]
  },
  {
    id: 'ai-infrastructure',
    index: '03',
    title: 'AI Infrastructure',
    shortDesc: 'Building computational foundations for efficient AI training and inference.',
    deepDesc:
      'Intelligent models require resilient, deterministic execution environments. We engineer distributed training orchestration and high-throughput inference systems built for sustained reliability.',
    focusAreas: [
      'Distributed training & checkpointing pipelines',
      'Low-latency inference serving architectures',
      'Deterministic scheduling & resource orchestration'
    ]
  },
  {
    id: 'kernel-engineering',
    index: '04',
    title: 'Kernel Engineering',
    shortDesc: 'Low-level optimization and computational performance engineering.',
    deepDesc:
      'True computational advantage is won close to the silicon. Vedexa develops custom low-level kernels, fused operators, and memory-hierarchy optimizations that eliminate bottlenecks between compute and bandwidth.',
    focusAreas: [
      'Operator fusion & custom execution kernels',
      'Memory-hierarchy & cache-aware tiling',
      'Precision-aware numerical execution'
    ]
  },
  {
    id: 'multimodal-intelligence',
    index: '05',
    title: 'Multimodal Intelligence',
    shortDesc: 'Research into AI systems capable of processing multiple information modalities.',
    deepDesc:
      'Real-world reasoning spans text, structured data, visual geometry, and symbolic representations. Our multimodal research explores unified latent spaces capable of coherent cross-modal computation.',
    focusAreas: [
      'Unified cross-modal representation spaces',
      'Structured & unstructured signal integration',
      'Grounded contextual reasoning architectures'
    ]
  },
  {
    id: 'computational-research',
    index: '06',
    title: 'Computational Research',
    shortDesc: 'Exploration of emerging computational paradigms and intelligent systems.',
    deepDesc:
      'Beyond current transformer paradigms, Vedexa investigates long-horizon computational intelligence, algorithmic reasoning, and mathematically grounded models of adaptive computation.',
    focusAreas: [
      'Algorithmic & symbolic-neural synthesis',
      'Adaptive compute allocation mechanisms',
      'Next-generation computational paradigms'
    ]
  }
];

const RESEARCH_DOMAINS = [
  {
    id: 'foundation-engineering',
    label: 'Foundation Model Engineering',
    code: 'RES-01',
    summary:
      'End-to-end engineering of large-scale neural models, investigating scaling dynamics, initialization stability, and domain-specialized representation geometry.',
    principles: [
      'First-principles architecture formulation',
      'Controlled training stability & convergence analysis',
      'Modular adaptation for specialized knowledge domains'
    ]
  },
  {
    id: 'neural-computation',
    label: 'Neural Computation',
    code: 'RES-02',
    summary:
      'Fundamental inquiry into how information propagates, transforms, and persists across deep neural topologies during both training and inference.',
    principles: [
      'Information-theoretic analysis of layer representations',
      'Structured routing & dynamic computation graphs',
      'Compositional generalization under distribution shift'
    ]
  },
  {
    id: 'efficient-inference',
    label: 'Efficient Inference',
    code: 'RES-03',
    summary:
      'Designing execution pipelines that minimize memory footprint and latency overhead while preserving full model expressiveness.',
    principles: [
      'KV-state memory layout optimization',
      'Graph-level execution scheduling',
      'Predictable latency under concurrent workloads'
    ]
  },
  {
    id: 'hardware-aware',
    label: 'Hardware-Aware Optimization',
    code: 'RES-04',
    summary:
      'Co-designing neural operations with underlying accelerator memory hierarchies, interconnect topologies, and parallel execution units.',
    principles: [
      'Compute-to-memory bandwidth balancing',
      'Fused kernel design for reduced data movement',
      'Architecture-specific execution profiling'
    ]
  },
  {
    id: 'advanced-systems',
    label: 'Advanced Computational Systems',
    code: 'RES-05',
    summary:
      'Systems-level research unifying distributed compute fabrics, fault-tolerant state management, and deterministic execution engines.',
    principles: [
      'Deterministic distributed execution graphs',
      'High-reliability orchestration primitives',
      'Transparent telemetry and system observability'
    ]
  },
  {
    id: 'emerging-architectures',
    label: 'Emerging Intelligent Architectures',
    code: 'RES-06',
    summary:
      'Long-horizon exploration of non-standard neural topologies, adaptive depth computation, and unified multimodal reasoning frameworks.',
    principles: [
      'Beyond static feed-forward computation',
      'Cross-modal latent alignment',
      'Long-term architectural independence'
    ]
  }
];

const STACK_LAYERS = [
  {
    step: '01',
    name: 'Computational Infrastructure',
    tag: 'SYSTEMS & SILICON LAYER',
    desc: 'Hardware-aware execution fabrics, custom low-level kernels, memory hierarchy optimization, and deterministic distributed compute orchestration.'
  },
  {
    step: '02',
    name: 'Neural Architecture',
    tag: 'MATHEMATICAL TOPOLOGY',
    desc: 'Bespoke neural network topologies, attention and routing formulations, and mathematically grounded layer designs engineered for representational efficiency.'
  },
  {
    step: '03',
    name: 'Foundation Models',
    tag: 'CORE INTELLIGENCE LAYER',
    desc: 'Large-scale proprietary models—exemplified by Vedexa’s 18-billion-parameter language model—trained and refined as sovereign technological foundations.'
  },
  {
    step: '04',
    name: 'Intelligent Systems',
    tag: 'REASONING & ORCHESTRATION',
    desc: 'Domain-specialized reasoning engines, multimodal processing pipelines, and structured knowledge synthesis built directly atop our foundation models.'
  },
  {
    step: '05',
    name: 'Real-World Applications',
    tag: 'ENTERPRISE & SCIENTIFIC IMPACT',
    desc: 'Mission-critical deployments across enterprise intelligence, scientific computing, and sovereign organizational workflows where reliability is non-negotiable.'
  }
];

const ENTERPRISE_DOMAINS = [
  {
    id: 'enterprise-intelligence',
    code: 'CAP-01',
    title: 'Enterprise Intelligence',
    desc: 'Architectural capabilities for synthesizing complex organizational telemetry, internal documentation, and operational workflows into coherent decision-support systems.'
  },
  {
    id: 'industry-llms',
    code: 'CAP-02',
    title: 'Industry-Specific Language Models',
    desc: 'Foundation model adaptation methodologies designed for regulated, technical, and domain-intensive sectors requiring specialized terminology and strict governance.'
  },
  {
    id: 'knowledge-systems',
    code: 'CAP-03',
    title: 'Knowledge Systems',
    desc: 'High-precision retrieval, structured indexing, and grounded reasoning architectures engineered to maintain provenance across large institutional knowledge bases.'
  },
  {
    id: 'intelligent-automation',
    code: 'CAP-04',
    title: 'Intelligent Automation',
    desc: 'Deterministic, auditable AI execution pipelines capable of orchestrating multi-step analytical and technical workflows with human-in-the-loop verification.'
  },
  {
    id: 'scientific-computing',
    code: 'CAP-05',
    title: 'Research & Scientific Computing',
    desc: 'Computational intelligence architectures built to assist hypothesis formulation, literature synthesis, and complex mathematical or simulation-adjacent workflows.'
  },
  {
    id: 'advanced-compute',
    code: 'CAP-06',
    title: 'Advanced Computational Applications',
    desc: 'Low-level inference optimization and hardware-aware deployment engineering for organizations operating under strict latency, privacy, or sovereign compute constraints.'
  }
];

// ============================================================================
// ORIGINAL ABSTRACT SVG VISUALIZATIONS FOR TECHNOLOGY PILLARS
// ============================================================================
const PillarVisual = ({ id }) => {
  switch (id) {
    case 'foundation-models':
      return (
        <svg viewBox="0 0 220 90" className="w-full h-24" fill="none">
          {[18, 45, 72].map((y, idx) => (
            <g key={y}>
              <rect
                x={20 + idx * 14}
                y={y - 10}
                width={180 - idx * 28}
                height="16"
                rx="2"
                stroke={idx === 1 ? '#397BFF' : 'rgba(245,247,250,0.22)'}
                fill={idx === 1 ? 'rgba(57,123,255,0.12)' : 'rgba(17,21,29,0.7)'}
                strokeWidth="1"
              />
              <line
                x1={32 + idx * 14}
                y1={y - 2}
                x2={188 - idx * 14}
                y2={y - 2}
                stroke={idx === 1 ? '#7865FF' : 'rgba(146,155,170,0.3)'}
                strokeDasharray="4 4"
              />
            </g>
          ))}
          <circle cx="110" cy="43" r="4" fill="#397BFF" />
        </svg>
      );
    case 'neural-architecture':
      return (
        <svg viewBox="0 0 220 90" className="w-full h-24" fill="none">
          {/* Interconnected multi-layer topology */}
          <path
            d="M35 25 L110 20 L185 35 M35 25 L110 45 L185 60 M35 65 L110 45 L185 35 M35 65 L110 70 L185 60"
            stroke="rgba(57,123,255,0.45)"
            strokeWidth="1"
            className="animate-dash-flow"
          />
          {[
            [35, 25], [35, 65],
            [110, 20], [110, 45], [110, 70],
            [185, 35], [185, 60]
          ].map(([cx, cy], i) => (
            <circle
              key={i}
              cx={cx}
              cy={cy}
              r={i === 3 ? 4.5 : 3}
              fill={i === 3 ? '#397BFF' : '#080A0F'}
              stroke={i === 3 ? '#F5F7FA' : '#7865FF'}
              strokeWidth="1.4"
            />
          ))}
        </svg>
      );
    case 'ai-infrastructure':
      return (
        <svg viewBox="0 0 220 90" className="w-full h-24" fill="none">
          {[30, 88, 146].map((x, idx) => (
            <g key={x}>
              <rect
                x={x}
                y="18"
                width="44"
                height="54"
                rx="3"
                stroke="rgba(245,247,250,0.18)"
                fill="rgba(16,43,96,0.22)"
              />
              <line x1={x + 8} y1="32" x2={x + 36} y2="32" stroke="#397BFF" strokeWidth="1.5" />
              <line x1={x + 8} y1="45" x2={x + 36} y2="45" stroke="rgba(146,155,170,0.4)" strokeWidth="1.5" />
              <line x1={x + 8} y1="58" x2={x + 28} y2="58" stroke="#7865FF" strokeWidth="1.5" />
              {idx < 2 && (
                <line
                  x1={x + 44}
                  y1="45"
                  x2={x + 58}
                  y2="45"
                  stroke="#397BFF"
                  strokeWidth="1.2"
                  className="animate-dash-flow"
                />
              )}
            </g>
          ))}
        </svg>
      );
    case 'kernel-engineering':
      return (
        <svg viewBox="0 0 220 90" className="w-full h-24" fill="none">
          {/* Matrix tiling grid */}
          {Array.from({ length: 4 }).map((_, r) =>
            Array.from({ length: 8 }).map((__, c) => {
              const active = (r === 1 || r === 2) && c >= 2 && c <= 5;
              return (
                <rect
                  key={`${r}-${c}`}
                  x={26 + c * 21}
                  y={14 + r * 16}
                  width="17"
                  height="12"
                  rx="1.5"
                  fill={active ? 'rgba(57,123,255,0.28)' : 'rgba(245,247,250,0.04)'}
                  stroke={active ? '#397BFF' : 'rgba(245,247,250,0.12)'}
                  strokeWidth="0.9"
                />
              );
            })
          )}
        </svg>
      );
    case 'multimodal-intelligence':
      return (
        <svg viewBox="0 0 220 90" className="w-full h-24" fill="none">
          <circle cx="88" cy="45" r="24" stroke="#397BFF" strokeWidth="1.2" fill="rgba(57,123,255,0.08)" />
          <circle cx="132" cy="45" r="24" stroke="#7865FF" strokeWidth="1.2" fill="rgba(120,101,255,0.08)" />
          <circle cx="110" cy="45" r="7" fill="#F5F7FA" fillOpacity="0.15" stroke="#F5F7FA" strokeWidth="1.2" />
          <circle cx="110" cy="45" r="2.2" fill="#397BFF" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 220 90" className="w-full h-24" fill="none">
          <polygon
            points="110,12 162,45 110,78 58,45"
            stroke="#397BFF"
            strokeWidth="1.2"
            fill="rgba(16,43,96,0.25)"
          />
          <polygon
            points="110,24 144,45 110,66 76,45"
            stroke="#7865FF"
            strokeWidth="1"
            strokeDasharray="3 3"
          />
          <circle cx="110" cy="45" r="3" fill="#F5F7FA" />
        </svg>
      );
  }
};

// ============================================================================
// INTERACTIVE RESEARCH DIAGRAM (Updates per Selected Domain)
// ============================================================================
const ResearchTopologyDiagram = ({ activeId }) => {
  const configs = {
    'foundation-engineering': {
      title: 'FOUNDATION REPRESENTATION TOPOLOGY',
      nodes: ['Token Embedding', 'Deep Layer Stack', 'Latent Manifold', 'Domain Alignment'],
      accent: '#397BFF'
    },
    'neural-computation': {
      title: 'DYNAMIC COMPUTATION GRAPH',
      nodes: ['Input State', 'Sparse Routing', 'Residual Synthesis', 'Output Projection'],
      accent: '#7865FF'
    },
    'efficient-inference': {
      title: 'INFERENCE EXECUTION PIPELINE',
      nodes: ['Request Batch', 'KV-State Cache', 'Fused Attention', 'Streamed Output'],
      accent: '#397BFF'
    },
    'hardware-aware': {
      title: 'MEMORY-TO-COMPUTE CO-DESIGN',
      nodes: ['HBM Bandwidth', 'SRAM Tiling', 'Tensor Units', 'Register Writeback'],
      accent: '#7865FF'
    },
    'advanced-systems': {
      title: 'DISTRIBUTED ORCHESTRATION FABRIC',
      nodes: ['Scheduler', 'Compute Fabric', 'State Sync', 'Deterministic Verify'],
      accent: '#397BFF'
    },
    'emerging-architectures': {
      title: 'ADAPTIVE PARADIGM ARCHITECTURE',
      nodes: ['Multi-Signal Ingest', 'Adaptive Depth', 'Symbolic Bridge', 'Unified Output'],
      accent: '#7865FF'
    }
  };

  const cfg = configs[activeId] || configs['foundation-engineering'];

  return (
    <div className="bg-[#080A0F] border border-[rgba(245,247,250,0.08)] rounded-xl p-6 relative overflow-hidden">
      <div className="flex items-center justify-between mb-5">
        <span className="font-mono-tech text-[11px] tracking-widest text-[#397BFF] uppercase">
          {cfg.title}
        </span>
        <span className="font-mono-tech text-[11px] text-[#929BAA]">SCHEMATIC // LIVE</span>
      </div>

      <svg viewBox="0 0 560 180" className="w-full h-auto" fill="none">
        {/* Background subtle coordinate grid */}
        <line x1="0" y1="90" x2="560" y2="90" stroke="rgba(245,247,250,0.05)" />
        <line x1="280" y1="0" x2="280" y2="180" stroke="rgba(245,247,250,0.05)" />

        {/* Signal pathways */}
        <path
          d="M80 90 L210 90 L350 90 L480 90"
          stroke={cfg.accent}
          strokeWidth="1.5"
          className="animate-dash-flow"
        />
        <path
          d="M80 90 C 145 30, 285 30, 350 90"
          stroke="rgba(120,101,255,0.4)"
          strokeWidth="1"
          strokeDasharray="4 4"
        />
        <path
          d="M210 90 C 275 150, 415 150, 480 90"
          stroke="rgba(57,123,255,0.4)"
          strokeWidth="1"
          strokeDasharray="4 4"
        />

        {/* Nodes */}
        {cfg.nodes.map((label, idx) => {
          const x = 80 + idx * 133;
          return (
            <g key={label}>
              <rect
                x={x - 56}
                y={64}
                width="112"
                height="52"
                rx="6"
                fill="#11151D"
                stroke={idx === 1 || idx === 2 ? cfg.accent : 'rgba(245,247,250,0.16)'}
                strokeWidth="1.2"
              />
              <circle cx={x} cy={64} r="3" fill={cfg.accent} />
              <text
                x={x}
                y={94}
                textAnchor="middle"
                fill="#F5F7FA"
                fontSize="10.5"
                fontFamily="IBM Plex Mono, monospace"
              >
                {label}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
};

// ============================================================================
// REUSABLE ENTERPRISE CONTACT FORM (Client-side Validation, No Alerts)
// ============================================================================
const ContactForm = ({ compact = false }) => {
  const [formData, setFormData] = useState({
    fullName: '',
    workEmail: '',
    organization: '',
    interest: 'Foundation Models',
    description: ''
  });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const newErrors = {};
    if (!formData.fullName.trim()) newErrors.fullName = 'Full name is required.';
    if (!formData.workEmail.trim()) {
      newErrors.workEmail = 'Work email is required.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.workEmail.trim())) {
      newErrors.workEmail = 'Please enter a valid work email address.';
    }
    if (!formData.organization.trim()) newErrors.organization = 'Organization is required.';
    if (!formData.description.trim() || formData.description.trim().length < 15) {
      newErrors.description = 'Please provide a brief project or inquiry description (at least 15 characters).';
    }
    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="bg-[#11151D] border border-[#397BFF]/40 rounded-xl p-8 text-center">
        <div className="w-12 h-12 rounded-full bg-[#397BFF]/15 border border-[#397BFF]/40 flex items-center justify-center mx-auto mb-4">
          <CheckCircle2 className="w-6 h-6 text-[#397BFF]" />
        </div>
        <h3 className="font-display text-2xl font-semibold text-[#F5F7FA] mb-2">
          Inquiry Logged Successfully
        </h3>
        <p className="text-[#929BAA] max-w-md mx-auto text-sm leading-relaxed mb-6">
          Thank you, <span className="text-[#F5F7FA]">{formData.fullName}</span>. Your technical inquiry regarding{' '}
          <span className="text-[#397BFF]">{formData.interest}</span> has been recorded for review by the Vedexa
          engineering team in Melbourne, Australia.
        </p>
        <button
          type="button"
          onClick={() => {
            setSubmitted(false);
            setFormData({
              fullName: '',
              workEmail: '',
              organization: '',
              interest: 'Foundation Models',
              description: ''
            });
          }}
          className="font-mono-tech text-xs uppercase tracking-wider px-5 py-2.5 rounded-lg border border-[rgba(245,247,250,0.16)] text-[#F5F7FA] hover:border-[#397BFF] transition-colors"
        >
          Submit Another Inquiry
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className={`bg-[#11151D] border border-[rgba(245,247,250,0.08)] rounded-xl ${compact ? 'p-6 md:p-8' : 'p-6 md:p-10'}`}
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-5">
        <div>
          <label className="block font-mono-tech text-xs uppercase tracking-wider text-[#929BAA] mb-2">
            Full Name *
          </label>
          <input
            type="text"
            value={formData.fullName}
            onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
            placeholder="Dr. Elena Vance"
            className="w-full bg-[#080A0F] border border-[rgba(245,247,250,0.12)] rounded-lg px-4 py-3 text-sm text-[#F5F7FA] placeholder-[#929BAA]/50 focus:outline-none focus:border-[#397BFF] transition-colors"
          />
          {errors.fullName && (
            <p className="mt-1.5 text-xs text-rose-400 flex items-center gap-1">
              <AlertCircle className="w-3.5 h-3.5" /> {errors.fullName}
            </p>
          )}
        </div>

        <div>
          <label className="block font-mono-tech text-xs uppercase tracking-wider text-[#929BAA] mb-2">
            Work Email *
          </label>
          <input
            type="email"
            value={formData.workEmail}
            onChange={(e) => setFormData({ ...formData, workEmail: e.target.value })}
            placeholder="name@organization.com"
            className="w-full bg-[#080A0F] border border-[rgba(245,247,250,0.12)] rounded-lg px-4 py-3 text-sm text-[#F5F7FA] placeholder-[#929BAA]/50 focus:outline-none focus:border-[#397BFF] transition-colors"
          />
          {errors.workEmail && (
            <p className="mt-1.5 text-xs text-rose-400 flex items-center gap-1">
              <AlertCircle className="w-3.5 h-3.5" /> {errors.workEmail}
            </p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-5">
        <div>
          <label className="block font-mono-tech text-xs uppercase tracking-wider text-[#929BAA] mb-2">
            Organization *
          </label>
          <input
            type="text"
            value={formData.organization}
            onChange={(e) => setFormData({ ...formData, organization: e.target.value })}
            placeholder="Organization or Research Institution"
            className="w-full bg-[#080A0F] border border-[rgba(245,247,250,0.12)] rounded-lg px-4 py-3 text-sm text-[#F5F7FA] placeholder-[#929BAA]/50 focus:outline-none focus:border-[#397BFF] transition-colors"
          />
          {errors.organization && (
            <p className="mt-1.5 text-xs text-rose-400 flex items-center gap-1">
              <AlertCircle className="w-3.5 h-3.5" /> {errors.organization}
            </p>
          )}
        </div>

        <div>
          <label className="block font-mono-tech text-xs uppercase tracking-wider text-[#929BAA] mb-2">
            Area of Interest *
          </label>
          <select
            value={formData.interest}
            onChange={(e) => setFormData({ ...formData, interest: e.target.value })}
            className="w-full bg-[#080A0F] border border-[rgba(245,247,250,0.12)] rounded-lg px-4 py-3 text-sm text-[#F5F7FA] focus:outline-none focus:border-[#397BFF] transition-colors"
          >
            <option value="Foundation Models">Foundation Models</option>
            <option value="Neural Architecture">Neural Architecture</option>
            <option value="AI Infrastructure & Kernel Engineering">AI Infrastructure & Kernel Engineering</option>
            <option value="Enterprise Solutions">Enterprise Solutions</option>
            <option value="Research Collaboration">Research Collaboration</option>
            <option value="General Inquiry">General Inquiry</option>
          </select>
        </div>
      </div>

      <div className="mb-6">
        <label className="block font-mono-tech text-xs uppercase tracking-wider text-[#929BAA] mb-2">
          Project Description *
        </label>
        <textarea
          rows={4}
          value={formData.description}
          onChange={(e) => setFormData({ ...formData, description: e.target.value })}
          placeholder="Outline your technical objectives, architectural requirements, or research focus..."
          className="w-full bg-[#080A0F] border border-[rgba(245,247,250,0.12)] rounded-lg px-4 py-3 text-sm text-[#F5F7FA] placeholder-[#929BAA]/50 focus:outline-none focus:border-[#397BFF] transition-colors resize-none"
        />
        {errors.description && (
          <p className="mt-1.5 text-xs text-rose-400 flex items-center gap-1">
            <AlertCircle className="w-3.5 h-3.5" /> {errors.description}
          </p>
        )}
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-2 text-xs text-[#929BAA] font-mono-tech">
          <Lock className="w-3.5 h-3.5 text-[#397BFF]" />
          <span>Confidential Technical Submission</span>
        </div>
        <button
          type="submit"
          className="inline-flex items-center justify-center gap-2 bg-[#397BFF] hover:bg-[#2a68eb] text-[#F5F7FA] font-medium text-sm px-6 py-3.5 rounded-lg transition-all shadow-lg shadow-[#397BFF]/20"
        >
          <span>Initiate a Conversation</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </form>
  );
};

// ============================================================================
// LEGAL MODAL (Privacy Policy & Terms of Service)
// ============================================================================
const LegalModal = ({ type, onClose }) => {
  if (!type) return null;
  const isPrivacy = type === 'privacy';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4"
      role="dialog"
      aria-modal="true"
    >
      <div className="bg-[#11151D] border border-[rgba(245,247,250,0.12)] rounded-2xl max-w-2xl w-full max-h-[85vh] flex flex-col overflow-hidden shadow-2xl">
        <div className="flex items-center justify-between px-6 py-5 border-b border-[rgba(245,247,250,0.08)]">
          <div>
            <span className="font-mono-tech text-[11px] uppercase tracking-widest text-[#397BFF]">
              VEDExA LEGAL GOVERNANCE
            </span>
            <h3 className="font-display text-xl font-semibold text-[#F5F7FA] mt-0.5">
              {isPrivacy ? 'Privacy Policy' : 'Terms of Service'}
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-lg text-[#929BAA] hover:text-[#F5F7FA] hover:bg-[#191F2B] transition-colors"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 overflow-y-auto space-y-5 text-sm text-[#929BAA] leading-relaxed">
          {isPrivacy ? (
            <>
              <p>
                <strong className="text-[#F5F7FA]">1. Overview & Jurisdiction:</strong> Vedexa (registered in
                Melbourne, Victoria, Australia) respects the confidentiality and privacy of all visitors,
                researchers, and enterprise partners interacting with Vedexa.ai.
              </p>
              <p>
                <strong className="text-[#F5F7FA]">2. Information Collected:</strong> We only collect information
                explicitly submitted through our technical inquiry forms—including full name, work email,
                organization, area of interest, and project description.
              </p>
              <p>
                <strong className="text-[#F5F7FA]">3. Purpose of Processing:</strong> Submitted information is used
                strictly to evaluate and respond to engineering, research, and enterprise inquiries. Vedexa does
                not sell, rent, or broker personal or organizational data to third parties.
              </p>
              <p>
                <strong className="text-[#F5F7FA]">4. Data Security:</strong> We apply engineering-grade safeguards
                to protect submitted communications against unauthorized access, disclosure, or alteration.
              </p>
            </>
          ) : (
            <>
              <p>
                <strong className="text-[#F5F7FA]">1. Acceptance of Terms:</strong> By accessing Vedexa.ai, you
                agree to these Terms of Service governed by the laws applicable in Victoria, Australia.
              </p>
              <p>
                <strong className="text-[#F5F7FA]">2. Intellectual Property:</strong> All architectural concepts,
                brand marks (VEDExA), visual schematics, and technical documentation presented on this website
                remain the exclusive intellectual property of Vedexa.
              </p>
              <p>
                <strong className="text-[#F5F7FA]">3. Informational Purpose:</strong> Descriptions of Vedexa’s
                research domains, 18-billion-parameter language model, and enterprise application capabilities are
                provided for informational purposes and do not constitute a binding service-level agreement.
              </p>
              <p>
                <strong className="text-[#F5F7FA]">4. Modifications:</strong> Vedexa reserves the right to refine
                technical descriptions and these terms as our research and engineering programs evolve.
              </p>
            </>
          )}
        </div>

        <div className="px-6 py-4 border-t border-[rgba(245,247,250,0.08)] flex justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2 rounded-lg bg-[#191F2B] hover:bg-[#397BFF] text-[#F5F7FA] text-sm font-medium transition-colors"
          >
            Acknowledge & Close
          </button>
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// PAGE 1: HOME (ALL 10 SECTIONS)
// ============================================================================
const HomePage = ({ navigate, reducedMotion }) => {
  const [activeResearch, setActiveResearch] = useState(RESEARCH_DOMAINS[0].id);
  const [activeModelTab, setActiveModelTab] = useState('overview');
  const [activeStackLayer, setActiveStackLayer] = useState(0);

  const selectedResearchObj =
    RESEARCH_DOMAINS.find((r) => r.id === activeResearch) || RESEARCH_DOMAINS[0];

  return (
    <div className="page-enter">
      {/* SECTION 1: HERO */}
      <section className="relative min-h-[92vh] flex items-center overflow-hidden bg-[#080A0F] border-b border-[rgba(245,247,250,0.08)]">
        <NeuralHeroCanvas reducedMotion={reducedMotion} />

        {/* Subtle gradient vignette for crisp text legibility */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#080A0F] via-[#080A0F]/80 to-transparent pointer-events-none" />

        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 py-24 w-full">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-[#11151D]/90 border border-[rgba(57,123,255,0.3)] mb-8">
              <span className="w-2 h-2 rounded-full bg-[#397BFF] animate-pulse-slow" />
              <span className="font-mono-tech text-[11px] tracking-[0.14em] text-[#929BAA] uppercase">
                DEEP-TECH AI RESEARCH &amp; SYSTEMS ENGINEERING // MELBOURNE, AUSTRALIA
              </span>
            </div>

            <h1 className="font-display text-4xl sm:text-6xl lg:text-[68px] font-semibold text-[#F5F7FA] leading-[1.05] tracking-[-0.03em] mb-6">
              Engineering the Architecture of Intelligence.
            </h1>

            <p className="text-lg sm:text-xl text-[#929BAA] leading-relaxed max-w-2xl mb-10 font-light">
              Building the models, neural architectures, and computational foundations that power the next
              generation of intelligent systems.
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <button
                onClick={() => navigate('technology')}
                className="inline-flex items-center gap-2.5 bg-[#397BFF] hover:bg-[#2a68eb] text-[#F5F7FA] font-medium px-7 py-4 rounded-lg transition-all shadow-lg shadow-[#397BFF]/25"
              >
                <span>Explore Our Technology</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                onClick={() => navigate('about')}
                className="inline-flex items-center gap-2.5 bg-[#11151D]/80 hover:bg-[#191F2B] text-[#F5F7FA] border border-[rgba(245,247,250,0.14)] font-medium px-7 py-4 rounded-lg transition-all"
              >
                <span>Discover Vedexa</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: INTRODUCTION */}
      <section className="py-24 lg:py-32 bg-[#080A0F] border-b border-[rgba(245,247,250,0.08)]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6">
              <span className="font-mono-tech text-xs tracking-[0.18em] text-[#397BFF] uppercase block mb-4">
                01 // FOUNDATIONAL ENGINEERING
              </span>
              <h2 className="font-display text-3xl sm:text-5xl font-semibold text-[#F5F7FA] tracking-[-0.02em] leading-[1.1] mb-6">
                Intelligence, Engineered at Its Core.
              </h2>
              <p className="text-[#929BAA] text-base sm:text-lg leading-relaxed mb-6">
                Most modern AI software operates as a thin interface layered over opaque third-party APIs.
                Vedexa operates at a fundamentally deeper stratum.
              </p>
              <p className="text-[#929BAA] text-base leading-relaxed">
                We architect the underlying neural topologies, train proprietary foundation models, and engineer
                the low-level computational infrastructure that makes intelligent computation possible—delivering
                technological independence, scientific precision, and enterprise-grade control.
              </p>
            </div>

            {/* Architectural Stack Comparison Diagram */}
            <div className="lg:col-span-6">
              <div className="bg-[#11151D] border border-[rgba(245,247,250,0.08)] rounded-2xl p-6 sm:p-8">
                <div className="flex items-center justify-between mb-6 pb-4 border-b border-[rgba(245,247,250,0.08)]">
                  <span className="font-mono-tech text-xs text-[#F5F7FA] uppercase tracking-wider">
                    ARCHITECTURAL DEPTH COMPARISON
                  </span>
                  <span className="font-mono-tech text-[11px] text-[#397BFF]">VERTICAL INTEGRATION</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Surface Wrapper Column */}
                  <div className="bg-[#080A0F] border border-[rgba(245,247,250,0.06)] rounded-xl p-5 flex flex-col justify-between">
                    <div>
                      <span className="font-mono-tech text-[10px] uppercase tracking-widest text-[#929BAA]">
                        SURFACE AI WRAPPERS
                      </span>
                      <div className="mt-4 space-y-2.5">
                        <div className="px-3 py-2 rounded bg-[#191F2B] text-xs text-[#F5F7FA] border border-[rgba(245,247,250,0.08)]">
                          Prompt &amp; UI Layer
                        </div>
                        <div className="px-3 py-2 rounded bg-[#080A0F] text-xs text-[#929BAA]/60 border border-dashed border-[rgba(245,247,250,0.1)]">
                          External Third-Party API
                        </div>
                        <div className="px-3 py-6 rounded bg-[#080A0F] text-[11px] font-mono-tech text-center text-[#929BAA]/40 border border-dashed border-[rgba(245,247,250,0.08)]">
                          Opaque External Stack
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Vedexa Core Engineering Column */}
                  <div className="bg-[#102B60]/25 border border-[#397BFF]/40 rounded-xl p-5">
                    <span className="font-mono-tech text-[10px] uppercase tracking-widest text-[#397BFF]">
                      VEDExA CORE ARCHITECTURE
                    </span>
                    <div className="mt-4 space-y-2">
                      {[
                        'Intelligent Systems & Domain Reasoning',
                        'Proprietary Foundation Models (18B)',
                        'Custom Neural Network Topologies',
                        'Inference & Training Infrastructure',
                        'Kernel-Level & Hardware-Aware Compute'
                      ].map((layer, idx) => (
                        <div
                          key={layer}
                          className="px-3 py-2 rounded bg-[#11151D] text-xs text-[#F5F7FA] border border-[#397BFF]/30 flex items-center justify-between"
                        >
                          <span>{layer}</span>
                          <span className="font-mono-tech text-[10px] text-[#397BFF]">L{5 - idx}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: TECHNOLOGY PILLARS */}
      <section className="py-24 lg:py-32 bg-[#11151D] border-b border-[rgba(245,247,250,0.08)]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div>
              <span className="font-mono-tech text-xs tracking-[0.18em] text-[#397BFF] uppercase block mb-3">
                02 // CORE CAPABILITIES
              </span>
              <h2 className="font-display text-3xl sm:text-5xl font-semibold text-[#F5F7FA] tracking-[-0.02em]">
                Six Pillars of Deep-Tech AI.
              </h2>
            </div>
            <button
              onClick={() => navigate('technology')}
              className="inline-flex items-center gap-2 font-mono-tech text-xs uppercase tracking-wider text-[#397BFF] hover:text-[#F5F7FA] transition-colors"
            >
              <span>Inspect Full Architecture</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {TECHNOLOGY_PILLARS.map((pillar) => (
              <button
                key={pillar.id}
                onClick={() => navigate('technology', pillar.id)}
                className="vedexa-card rounded-xl p-6 text-left flex flex-col justify-between group cursor-pointer"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="font-mono-tech text-xs text-[#397BFF]">{pillar.index}</span>
                    <ChevronRight className="w-4 h-4 text-[#929BAA] group-hover:text-[#397BFF] group-hover:translate-x-1 transition-all" />
                  </div>
                  <div className="bg-[#080A0F] rounded-lg border border-[rgba(245,247,250,0.06)] p-3 mb-5">
                    <PillarVisual id={pillar.id} />
                  </div>
                  <h3 className="font-display text-xl font-semibold text-[#F5F7FA] mb-2.5 group-hover:text-[#397BFF] transition-colors">
                    {pillar.title}
                  </h3>
                  <p className="text-sm text-[#929BAA] leading-relaxed">{pillar.shortDesc}</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 4: RESEARCH & DEVELOPMENT */}
      <section className="py-24 lg:py-32 bg-[#080A0F] border-b border-[rgba(245,247,250,0.08)]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="max-w-3xl mb-14">
            <span className="font-mono-tech text-xs tracking-[0.18em] text-[#7865FF] uppercase block mb-3">
              03 // RESEARCH &amp; DEVELOPMENT
            </span>
            <h2 className="font-display text-3xl sm:text-5xl font-semibold text-[#F5F7FA] tracking-[-0.02em] mb-4">
              Beyond Applications. Into Architecture.
            </h2>
            <p className="text-[#929BAA] text-base sm:text-lg leading-relaxed">
              Our research program is structured around long-horizon engineering inquiries into neural computation,
              efficient execution, and foundational intelligence systems.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Domain Selector */}
            <div className="lg:col-span-5 space-y-2.5">
              {RESEARCH_DOMAINS.map((domain) => {
                const isActive = domain.id === activeResearch;
                return (
                  <button
                    key={domain.id}
                    onClick={() => setActiveResearch(domain.id)}
                    className={`w-full text-left px-5 py-4 rounded-xl border transition-all flex items-center justify-between ${
                      isActive
                        ? 'bg-[#191F2B] border-[#397BFF] text-[#F5F7FA]'
                        : 'bg-[#11151D] border-[rgba(245,247,250,0.06)] text-[#929BAA] hover:border-[rgba(245,247,250,0.2)] hover:text-[#F5F7FA]'
                    }`}
                  >
                    <div>
                      <span className="font-mono-tech text-[10px] tracking-widest text-[#397BFF] block mb-0.5">
                        {domain.code}
                      </span>
                      <span className="font-display font-medium text-base">{domain.label}</span>
                    </div>
                    <ChevronRight
                      className={`w-4 h-4 transition-transform ${
                        isActive ? 'text-[#397BFF] translate-x-0.5' : 'opacity-40'
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            {/* Live Technical Diagram & Notes */}
            <div className="lg:col-span-7 space-y-6">
              <ResearchTopologyDiagram activeId={activeResearch} />

              <div className="bg-[#11151D] border border-[rgba(245,247,250,0.08)] rounded-xl p-6 sm:p-8">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-display text-2xl font-semibold text-[#F5F7FA]">
                    {selectedResearchObj.label}
                  </h3>
                  <span className="font-mono-tech text-xs text-[#7865FF]">{selectedResearchObj.code}</span>
                </div>
                <p className="text-[#929BAA] text-sm sm:text-base leading-relaxed mb-6">
                  {selectedResearchObj.summary}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-6">
                  {selectedResearchObj.principles.map((p) => (
                    <div
                      key={p}
                      className="bg-[#080A0F] border border-[rgba(245,247,250,0.06)] rounded-lg p-3.5 text-xs text-[#F5F7FA]/90 leading-relaxed"
                    >
                      {p}
                    </div>
                  ))}
                </div>
                <button
                  onClick={() => navigate('research')}
                  className="inline-flex items-center gap-2 font-mono-tech text-xs uppercase tracking-wider text-[#397BFF] hover:text-[#F5F7FA] transition-colors"
                >
                  <span>Explore Research &amp; Development</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 5: FEATURED TECHNOLOGY (18B LANGUAGE MODEL) */}
      <section className="py-24 lg:py-32 bg-[#11151D] border-b border-[rgba(245,247,250,0.08)]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5">
              <span className="font-mono-tech text-xs tracking-[0.18em] text-[#397BFF] uppercase block mb-3">
                04 // FEATURED TECHNOLOGY MILESTONE
              </span>
              <h2 className="font-display text-3xl sm:text-5xl font-semibold text-[#F5F7FA] tracking-[-0.02em] leading-[1.1] mb-6">
                Building Intelligence at Scale.
              </h2>
              <div className="inline-flex items-baseline gap-3 bg-[#080A0F] border border-[#397BFF]/40 rounded-xl px-5 py-4 mb-6">
                <span className="font-display text-4xl font-bold text-[#397BFF]">18B</span>
                <span className="font-mono-tech text-xs uppercase tracking-wider text-[#F5F7FA]">
                  Parameter Language Model
                </span>
              </div>
              <p className="text-[#929BAA] text-base leading-relaxed mb-8">
                Vedexa has developed an 18-billion-parameter language model—an internal engineering milestone
                demonstrating our end-to-end capability in foundation-model architecture, training systems, and
                computational execution.
              </p>
              <button
                onClick={() => navigate('models')}
                className="inline-flex items-center gap-2 bg-[#191F2B] hover:bg-[#397BFF] border border-[rgba(245,247,250,0.12)] text-[#F5F7FA] text-sm font-medium px-6 py-3.5 rounded-lg transition-all"
              >
                <span>View Foundation Models</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            {/* Interactive Tabbed Breakdown */}
            <div className="lg:col-span-7 bg-[#080A0F] border border-[rgba(245,247,250,0.08)] rounded-2xl overflow-hidden">
              <div className="flex flex-wrap border-b border-[rgba(245,247,250,0.08)] bg-[#11151D]/60">
                {[
                  { id: 'overview', label: 'Model Overview' },
                  { id: 'architecture', label: 'Architecture' },
                  { id: 'applications', label: 'Intended Applications' },
                  { id: 'philosophy', label: 'Research Philosophy' }
                ].map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveModelTab(tab.id)}
                    className={`px-5 py-4 font-mono-tech text-xs uppercase tracking-wider transition-colors border-b-2 ${
                      activeModelTab === tab.id
                        ? 'border-[#397BFF] text-[#F5F7FA] bg-[#080A0F]'
                        : 'border-transparent text-[#929BAA] hover:text-[#F5F7FA]'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              <div className="p-6 sm:p-8 min-h-[280px]">
                {activeModelTab === 'overview' && (
                  <div className="space-y-4">
                    <h3 className="font-display text-xl font-semibold text-[#F5F7FA]">
                      End-to-End Foundation Model Engineering
                    </h3>
                    <p className="text-sm text-[#929BAA] leading-relaxed">
                      Our 18-billion-parameter language model represents a foundational engineering achievement
                      built to validate Vedexa’s internal model design, distributed training orchestration, and
                      inference systems.
                    </p>
                    <p className="text-sm text-[#929BAA] leading-relaxed">
                      Rather than treating model development as an opaque black box, every stage—from architectural
                      specification to low-level runtime execution—is engineered internally with full visibility
                      and scientific rigor.
                    </p>
                  </div>
                )}

                {activeModelTab === 'architecture' && (
                  <div className="space-y-5">
                    <h3 className="font-display text-xl font-semibold text-[#F5F7FA]">
                      Conceptual Neural Architecture
                    </h3>
                    <p className="text-sm text-[#929BAA] leading-relaxed">
                      Structured as a deep neural language architecture emphasizing balanced parameter allocation,
                      stable gradient flow, and hardware-conscious tensor layout.
                    </p>
                    {/* Conceptual Layer Diagram */}
                    <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 pt-2">
                      {['Input Tokenization', 'Deep Attention Blocks', 'Feed-Forward Layers', 'Output Projection'].map(
                        (stage, idx) => (
                          <div
                            key={stage}
                            className="bg-[#11151D] border border-[#397BFF]/30 rounded-lg p-3.5 text-center"
                          >
                            <span className="font-mono-tech text-[10px] text-[#397BFF] block mb-1">
                              STAGE 0{idx + 1}
                            </span>
                            <span className="text-xs font-medium text-[#F5F7FA]">{stage}</span>
                          </div>
                        )
                      )}
                    </div>
                  </div>
                )}

                {activeModelTab === 'applications' && (
                  <div className="space-y-4">
                    <h3 className="font-display text-xl font-semibold text-[#F5F7FA]">
                      Intended Application Domains
                    </h3>
                    <p className="text-sm text-[#929BAA] leading-relaxed">
                      Designed as a versatile foundation capable of supporting specialized downstream systems:
                    </p>
                    <ul className="space-y-2.5 text-sm text-[#F5F7FA]/90">
                      <li className="flex items-start gap-2.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#397BFF] mt-2 shrink-0" />
                        <span>Domain-specific reasoning and technical synthesis across specialized industries</span>
                      </li>
                      <li className="flex items-start gap-2.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#397BFF] mt-2 shrink-0" />
                        <span>Enterprise knowledge systems requiring sovereign, customizable model control</span>
                      </li>
                      <li className="flex items-start gap-2.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#397BFF] mt-2 shrink-0" />
                        <span>Structured generation and analytical workflow assistance</span>
                      </li>
                    </ul>
                  </div>
                )}

                {activeModelTab === 'philosophy' && (
                  <div className="space-y-4">
                    <h3 className="font-display text-xl font-semibold text-[#F5F7FA]">
                      First-Principles Research Philosophy
                    </h3>
                    <p className="text-sm text-[#929BAA] leading-relaxed">
                      At Vedexa, scale is never pursued for headlines alone. Our 18B model reflects a commitment
                      to architectural clarity, computational efficiency, and reproducible engineering—building
                      systems we understand down to the mathematical and kernel level.
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 6: ENGINEERING PHILOSOPHY (Interactive 5-Layer Stack) */}
      <section className="py-24 lg:py-32 bg-[#080A0F] border-b border-[rgba(245,247,250,0.08)]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="max-w-3xl mb-14">
            <span className="font-mono-tech text-xs tracking-[0.18em] text-[#397BFF] uppercase block mb-3">
              05 // ENGINEERING PHILOSOPHY
            </span>
            <h2 className="font-display text-3xl sm:text-5xl font-semibold text-[#F5F7FA] tracking-[-0.02em] mb-4">
              From First Principles to Intelligent Systems.
            </h2>
            <p className="text-[#929BAA] text-base sm:text-lg leading-relaxed">
              Select any architectural layer below to inspect how Vedexa connects low-level computational
              infrastructure directly to real-world intelligent systems.
            </p>
          </div>

          {/* Interactive 5-Stage Horizontal Flow */}
          <div className="grid grid-cols-1 md:grid-cols-5 gap-3 mb-8">
            {STACK_LAYERS.map((layer, idx) => {
              const isSelected = activeStackLayer === idx;
              return (
                <button
                  key={layer.step}
                  onClick={() => setActiveStackLayer(idx)}
                  onMouseEnter={() => setActiveStackLayer(idx)}
                  className={`p-5 rounded-xl border text-left transition-all relative ${
                    isSelected
                      ? 'bg-[#102B60]/40 border-[#397BFF] shadow-lg shadow-[#397BFF]/15'
                      : 'bg-[#11151D] border-[rgba(245,247,250,0.08)] hover:border-[rgba(245,247,250,0.25)]'
                  }`}
                >
                  <span className="font-mono-tech text-xs text-[#397BFF] block mb-2">{layer.step}</span>
                  <h3 className="font-display text-sm font-semibold text-[#F5F7FA] leading-snug">
                    {layer.name}
                  </h3>
                </button>
              );
            })}
          </div>

          {/* Active Layer Detail Panel */}
          <div className="bg-[#11151D] border border-[#397BFF]/35 rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="max-w-3xl">
              <span className="font-mono-tech text-[11px] uppercase tracking-widest text-[#397BFF] block mb-2">
                LAYER {STACK_LAYERS[activeStackLayer].step} // {STACK_LAYERS[activeStackLayer].tag}
              </span>
              <h3 className="font-display text-2xl font-semibold text-[#F5F7FA] mb-3">
                {STACK_LAYERS[activeStackLayer].name}
              </h3>
              <p className="text-[#929BAA] text-sm sm:text-base leading-relaxed">
                {STACK_LAYERS[activeStackLayer].desc}
              </p>
            </div>
            <button
              onClick={() => navigate('engineering')}
              className="shrink-0 inline-flex items-center gap-2 font-mono-tech text-xs uppercase tracking-wider px-5 py-3 rounded-lg bg-[#191F2B] hover:bg-[#397BFF] text-[#F5F7FA] transition-colors"
            >
              <span>Systems Engineering</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* SECTION 7: ENTERPRISE APPLICATIONS */}
      <section className="py-24 lg:py-32 bg-[#11151D] border-b border-[rgba(245,247,250,0.08)]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-[#191F2B] border border-[rgba(245,247,250,0.1)] mb-4">
                <Shield className="w-3.5 h-3.5 text-[#397BFF]" />
                <span className="font-mono-tech text-[10px] uppercase tracking-widest text-[#929BAA]">
                  ARCHITECTURAL CAPABILITIES &amp; APPLICATION DOMAINS
                </span>
              </div>
              <h2 className="font-display text-3xl sm:text-5xl font-semibold text-[#F5F7FA] tracking-[-0.02em]">
                Enterprise &amp; Scientific Domains.
              </h2>
            </div>
            <p className="text-xs text-[#929BAA] max-w-sm leading-relaxed font-mono-tech">
              Note: The domains below represent Vedexa’s architectural capabilities and prospective application
              areas, distinct from verified third-party customer deployments.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
            {ENTERPRISE_DOMAINS.map((item) => (
              <div key={item.id} className="vedexa-card rounded-xl p-6">
                <span className="font-mono-tech text-[11px] text-[#397BFF] block mb-3">{item.code}</span>
                <h3 className="font-display text-lg font-semibold text-[#F5F7FA] mb-2.5">{item.title}</h3>
                <p className="text-sm text-[#929BAA] leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>

          <div className="text-center">
            <button
              onClick={() => navigate('enterprise')}
              className="inline-flex items-center gap-2 bg-[#191F2B] hover:bg-[#397BFF] border border-[rgba(245,247,250,0.12)] text-[#F5F7FA] text-sm font-medium px-6 py-3.5 rounded-lg transition-all"
            >
              <span>Explore Enterprise Solutions</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* SECTION 8: VISION */}
      <section className="py-28 lg:py-36 bg-gradient-to-b from-[#080A0F] via-[#102B60]/30 to-[#080A0F] vedexa-grid-bg border-b border-[rgba(245,247,250,0.08)]">
        <div className="max-w-5xl mx-auto px-6 lg:px-8 text-center">
          <span className="font-mono-tech text-xs tracking-[0.2em] text-[#397BFF] uppercase block mb-5">
            LONG-TERM TECHNOLOGICAL VISION
          </span>
          <h2 className="font-display text-3xl sm:text-5xl lg:text-6xl font-semibold text-[#F5F7FA] tracking-[-0.025em] leading-[1.08] mb-8">
            The Future of Intelligence Is Built, Not Borrowed.
          </h2>
          <p className="text-base sm:text-xl text-[#929BAA] leading-relaxed max-w-3xl mx-auto font-light">
            True technological sovereignty requires mastering the foundational layers of artificial intelligence.
            Vedexa is committed to advancing neural architecture, foundation models, and computational systems
            with patience, scientific rigor, and enduring engineering depth.
          </p>
        </div>
      </section>

      {/* SECTION 9: CONTACT */}
      <section className="py-24 lg:py-32 bg-[#080A0F]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5">
              <span className="font-mono-tech text-xs tracking-[0.18em] text-[#397BFF] uppercase block mb-3">
                INITIATE ENGAGEMENT
              </span>
              <h2 className="font-display text-3xl sm:text-5xl font-semibold text-[#F5F7FA] tracking-[-0.02em] leading-[1.1] mb-6">
                Let’s Engineer What Comes Next.
              </h2>
              <p className="text-[#929BAA] text-base leading-relaxed mb-8">
                Connect with our research and engineering leadership to discuss foundation models, custom neural
                architectures, or sovereign AI infrastructure.
              </p>
              <div className="bg-[#11151D] border border-[rgba(245,247,250,0.08)] rounded-xl p-5 inline-flex items-center gap-3.5">
                <MapPin className="w-5 h-5 text-[#397BFF] shrink-0" />
                <div>
                  <span className="font-mono-tech text-[10px] uppercase tracking-widest text-[#929BAA] block">
                    COMPANY REGISTRATION
                  </span>
                  <span className="text-sm font-medium text-[#F5F7FA]">Melbourne, Victoria, Australia</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <ContactForm compact />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

// ============================================================================
// PAGE 2: ABOUT VEDEXA
// ============================================================================
const AboutPage = ({ navigate }) => (
  <div className="page-enter py-20 lg:py-28 bg-[#080A0F]">
    <div className="max-w-7xl mx-auto px-6 lg:px-8">
      <div className="max-w-3xl mb-16">
        <span className="font-mono-tech text-xs tracking-[0.18em] text-[#397BFF] uppercase block mb-4">
          ABOUT VEDExA // MELBOURNE, AUSTRALIA
        </span>
        <h1 className="font-display text-4xl sm:text-6xl font-semibold text-[#F5F7FA] tracking-[-0.03em] leading-[1.08] mb-6">
          Ancient Wisdom. Modern Intelligence.
        </h1>
        <p className="text-lg text-[#929BAA] leading-relaxed">
          Vedexa is a deep-technology artificial intelligence research and engineering company registered in
          Melbourne, Victoria, Australia. We exist to engineer the foundational architectures, models, and
          computational systems that define the next era of intelligent computation.
        </p>
      </div>

      {/* Leadership & Registration Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-20">
        <div className="lg:col-span-7 bg-[#11151D] border border-[rgba(245,247,250,0.08)] rounded-2xl p-8">
          <span className="font-mono-tech text-xs text-[#397BFF] uppercase tracking-widest block mb-3">
            FOUNDER &amp; LEADERSHIP
          </span>
          <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#F5F7FA] mb-2">
            Roshan Mani Tripathi
          </h2>
          <p className="font-mono-tech text-xs text-[#929BAA] uppercase tracking-wider mb-6">
            Founder &amp; Chief Executive Officer
          </p>
          <p className="text-[#929BAA] text-sm sm:text-base leading-relaxed mb-4">
            Founded with a conviction that enduring artificial intelligence companies must own their core
            technological stack, Vedexa operates at the intersection of neural network research, large language
            model engineering, and low-level systems optimization.
          </p>
          <p className="text-[#929BAA] text-sm sm:text-base leading-relaxed">
            Our philosophy—<span className="text-[#F5F7FA]">“Ancient Wisdom. Modern Intelligence.”</span>—unites
            timeless first-principles inquiry with disciplined, modern computational engineering.
          </p>
        </div>

        <div className="lg:col-span-5 bg-[#11151D] border border-[rgba(245,247,250,0.08)] rounded-2xl p-8 flex flex-col justify-between">
          <div>
            <span className="font-mono-tech text-xs text-[#7865FF] uppercase tracking-widest block mb-4">
              INSTITUTIONAL PROFILE
            </span>
            <dl className="space-y-5">
              <div>
                <dt className="font-mono-tech text-[11px] text-[#929BAA] uppercase">Entity</dt>
                <dd className="text-base font-medium text-[#F5F7FA] mt-1">Vedexa (Vedexa.ai)</dd>
              </div>
              <div>
                <dt className="font-mono-tech text-[11px] text-[#929BAA] uppercase">Registration</dt>
                <dd className="text-base font-medium text-[#F5F7FA] mt-1">Melbourne, Victoria, Australia</dd>
              </div>
              <div>
                <dt className="font-mono-tech text-[11px] text-[#929BAA] uppercase">Core Positioning</dt>
                <dd className="text-base font-medium text-[#F5F7FA] mt-1">
                  Engineering the Architecture of Intelligence.
                </dd>
              </div>
              <div>
                <dt className="font-mono-tech text-[11px] text-[#929BAA] uppercase">Flagship Milestone</dt>
                <dd className="text-base font-medium text-[#397BFF] mt-1">
                  18-Billion-Parameter Language Model
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </div>

      {/* Core Principles */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
        {[
          {
            title: 'Technological Independence',
            desc: 'We build core models and systems internally rather than inheriting the constraints and opacity of external APIs.'
          },
          {
            title: 'Scientific Precision',
            desc: 'Every architectural choice is grounded in mathematical clarity, empirical verification, and disciplined engineering.'
          },
          {
            title: 'Long-Horizon Vision',
            desc: 'We design foundational technologies intended to endure and scale across generations of computational hardware.'
          }
        ].map((item, idx) => (
          <div key={item.title} className="vedexa-card rounded-xl p-6">
            <span className="font-mono-tech text-xs text-[#397BFF] block mb-3">0{idx + 1}</span>
            <h3 className="font-display text-xl font-semibold text-[#F5F7FA] mb-2.5">{item.title}</h3>
            <p className="text-sm text-[#929BAA] leading-relaxed">{item.desc}</p>
          </div>
        ))}
      </div>

      <div className="flex justify-center">
        <button
          onClick={() => navigate('contact')}
          className="inline-flex items-center gap-2 bg-[#397BFF] hover:bg-[#2a68eb] text-[#F5F7FA] font-medium px-7 py-3.5 rounded-lg transition-all"
        >
          <span>Connect with Vedexa</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  </div>
);

// ============================================================================
// PAGE 3: TECHNOLOGY
// ============================================================================
const TechnologyPage = ({ initialPillarId, navigate }) => {
  const [selectedId, setSelectedId] = useState(initialPillarId || TECHNOLOGY_PILLARS[0].id);

  useEffect(() => {
    if (initialPillarId) setSelectedId(initialPillarId);
  }, [initialPillarId]);

  const activePillar = TECHNOLOGY_PILLARS.find((p) => p.id === selectedId) || TECHNOLOGY_PILLARS[0];

  return (
    <div className="page-enter py-20 lg:py-28 bg-[#080A0F]">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="max-w-3xl mb-14">
          <span className="font-mono-tech text-xs tracking-[0.18em] text-[#397BFF] uppercase block mb-4">
            TECHNOLOGY ARCHITECTURE
          </span>
          <h1 className="font-display text-4xl sm:text-6xl font-semibold text-[#F5F7FA] tracking-[-0.03em] leading-[1.08] mb-6">
            Full-Stack Computational Intelligence.
          </h1>
          <p className="text-lg text-[#929BAA] leading-relaxed">
            Explore Vedexa’s six vertically integrated technology pillars—from low-level kernel optimization to
            domain-specific foundation models.
          </p>
        </div>

        {/* Interactive Pillar Inspector */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-16">
          <div className="lg:col-span-4 space-y-2.5">
            {TECHNOLOGY_PILLARS.map((pillar) => {
              const active = pillar.id === selectedId;
              return (
                <button
                  key={pillar.id}
                  onClick={() => setSelectedId(pillar.id)}
                  className={`w-full text-left px-5 py-4 rounded-xl border transition-all flex items-center justify-between ${
                    active
                      ? 'bg-[#191F2B] border-[#397BFF] text-[#F5F7FA]'
                      : 'bg-[#11151D] border-[rgba(245,247,250,0.08)] text-[#929BAA] hover:text-[#F5F7FA]'
                  }`}
                >
                  <div>
                    <span className="font-mono-tech text-[10px] text-[#397BFF] block">{pillar.index}</span>
                    <span className="font-display font-medium text-base">{pillar.title}</span>
                  </div>
                  <ChevronRight className={`w-4 h-4 ${active ? 'text-[#397BFF]' : 'opacity-40'}`} />
                </button>
              );
            })}
          </div>

          <div className="lg:col-span-8 bg-[#11151D] border border-[rgba(245,247,250,0.08)] rounded-2xl p-6 sm:p-10">
            <div className="flex items-center justify-between mb-6">
              <span className="font-mono-tech text-xs text-[#397BFF] uppercase tracking-widest">
                PILLAR {activePillar.index} // ARCHITECTURE SPEC
              </span>
              <span className="font-mono-tech text-[11px] text-[#929BAA]">VEDExA CORE</span>
            </div>

            <div className="bg-[#080A0F] border border-[rgba(245,247,250,0.06)] rounded-xl p-6 mb-8">
              <PillarVisual id={activePillar.id} />
            </div>

            <h2 className="font-display text-3xl font-semibold text-[#F5F7FA] mb-4">{activePillar.title}</h2>
            <p className="text-[#929BAA] text-base leading-relaxed mb-8">{activePillar.deepDesc}</p>

            <h3 className="font-mono-tech text-xs uppercase tracking-wider text-[#F5F7FA] mb-4">
              PRIMARY ENGINEERING FOCUS
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
              {activePillar.focusAreas.map((area) => (
                <div
                  key={area}
                  className="bg-[#080A0F] border border-[rgba(245,247,250,0.08)] rounded-lg p-4 text-xs text-[#F5F7FA]/90 leading-relaxed"
                >
                  {area}
                </div>
              ))}
            </div>

            <button
              onClick={() => navigate('contact')}
              className="inline-flex items-center gap-2 font-mono-tech text-xs uppercase tracking-wider text-[#397BFF] hover:text-[#F5F7FA] transition-colors"
            >
              <span>Discuss {activePillar.title}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// PAGE 4: RESEARCH & DEVELOPMENT
// ============================================================================
const ResearchPage = ({ navigate }) => {
  const [selectedId, setSelectedId] = useState(RESEARCH_DOMAINS[0].id);
  const current = RESEARCH_DOMAINS.find((r) => r.id === selectedId) || RESEARCH_DOMAINS[0];

  return (
    <div className="page-enter py-20 lg:py-28 bg-[#080A0F]">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="max-w-3xl mb-14">
          <span className="font-mono-tech text-xs tracking-[0.18em] text-[#7865FF] uppercase block mb-4">
            RESEARCH &amp; DEVELOPMENT
          </span>
          <h1 className="font-display text-4xl sm:text-6xl font-semibold text-[#F5F7FA] tracking-[-0.03em] leading-[1.08] mb-6">
            Beyond Applications. Into Architecture.
          </h1>
          <p className="text-lg text-[#929BAA] leading-relaxed">
            Vedexa conducts disciplined internal research across neural computation, foundation model engineering,
            hardware-aware optimization, and emerging intelligent architectures.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-16">
          <div className="lg:col-span-4 space-y-2.5">
            {RESEARCH_DOMAINS.map((item) => (
              <button
                key={item.id}
                onClick={() => setSelectedId(item.id)}
                className={`w-full text-left px-5 py-4 rounded-xl border transition-all ${
                  selectedId === item.id
                    ? 'bg-[#191F2B] border-[#7865FF] text-[#F5F7FA]'
                    : 'bg-[#11151D] border-[rgba(245,247,250,0.08)] text-[#929BAA] hover:text-[#F5F7FA]'
                }`}
              >
                <span className="font-mono-tech text-[10px] text-[#7865FF] block">{item.code}</span>
                <span className="font-display font-medium text-base">{item.label}</span>
              </button>
            ))}
          </div>

          <div className="lg:col-span-8 space-y-6">
            <ResearchTopologyDiagram activeId={selectedId} />
            <div className="bg-[#11151D] border border-[rgba(245,247,250,0.08)] rounded-2xl p-8">
              <h2 className="font-display text-2xl font-semibold text-[#F5F7FA] mb-3">{current.label}</h2>
              <p className="text-[#929BAA] text-base leading-relaxed mb-6">{current.summary}</p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {current.principles.map((p) => (
                  <div
                    key={p}
                    className="bg-[#080A0F] border border-[rgba(245,247,250,0.08)] rounded-lg p-4 text-xs text-[#F5F7FA]/90"
                  >
                    {p}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="bg-[#11151D] border border-[rgba(245,247,250,0.08)] rounded-2xl p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <h3 className="font-display text-xl font-semibold text-[#F5F7FA] mb-1">
              Research Collaboration &amp; Technical Dialogue
            </h3>
            <p className="text-sm text-[#929BAA]">
              Engage with Vedexa’s research team regarding foundational AI architectures and computational systems.
            </p>
          </div>
          <button
            onClick={() => navigate('contact')}
            className="shrink-0 inline-flex items-center gap-2 bg-[#397BFF] hover:bg-[#2a68eb] text-[#F5F7FA] text-sm font-medium px-6 py-3 rounded-lg transition-colors"
          >
            <span>Initiate Research Inquiry</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// PAGE 5: FOUNDATION MODELS (18B Milestone + Interactive Lifecycle)
// ============================================================================
const FoundationModelsPage = ({ navigate }) => {
  const [activeStage, setActiveStage] = useState(0);

  const lifecycleStages = [
    {
      code: 'STAGE 01',
      title: 'Architecture Design',
      desc: 'Formulating neural topologies, layer normalization schemes, and attention structures from first principles for representational stability.'
    },
    {
      code: 'STAGE 02',
      title: 'Training Systems',
      desc: 'Engineering deterministic, fault-tolerant distributed training pipelines with continuous numerical observability.'
    },
    {
      code: 'STAGE 03',
      title: 'Optimization & Alignment',
      desc: 'Refining model behavior, domain specialization, and kernel-level execution efficiency without sacrificing architectural clarity.'
    },
    {
      code: 'STAGE 04',
      title: 'Deployment Architecture',
      desc: 'Packaging foundation models for sovereign, low-latency inference environments tailored to enterprise governance.'
    }
  ];

  return (
    <div className="page-enter py-20 lg:py-28 bg-[#080A0F]">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="max-w-3xl mb-14">
          <span className="font-mono-tech text-xs tracking-[0.18em] text-[#397BFF] uppercase block mb-4">
            FOUNDATION MODELS
          </span>
          <h1 className="font-display text-4xl sm:text-6xl font-semibold text-[#F5F7FA] tracking-[-0.03em] leading-[1.08] mb-6">
            Sovereign Models, Engineered at Scale.
          </h1>
          <p className="text-lg text-[#929BAA] leading-relaxed">
            Vedexa designs and builds proprietary large language models and domain-specific foundation systems
            anchored by our 18-billion-parameter language model milestone.
          </p>
        </div>

        {/* 18B Flagship Feature Banner */}
        <div className="bg-[#11151D] border border-[#397BFF]/40 rounded-2xl p-8 sm:p-10 mb-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7">
              <span className="font-mono-tech text-xs text-[#397BFF] uppercase tracking-widest block mb-2">
                COMPANY TECHNOLOGY MILESTONE
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#F5F7FA] mb-4">
                Vedexa 18-Billion-Parameter Language Model
              </h2>
              <p className="text-[#929BAA] text-sm sm:text-base leading-relaxed mb-4">
                Developed internally by Vedexa, our 18B language model demonstrates our end-to-end engineering
                capability across neural architecture formulation, large-scale training orchestration, and
                inference optimization.
              </p>
              <p className="text-[#929BAA] text-sm leading-relaxed">
                This milestone establishes a verified internal foundation for specialized enterprise intelligence,
                domain-adapted language systems, and ongoing architectural research.
              </p>
            </div>
            <div className="lg:col-span-5 bg-[#080A0F] border border-[rgba(245,247,250,0.08)] rounded-xl p-6 text-center">
              <div className="font-display text-6xl font-bold text-[#397BFF] mb-2">18B</div>
              <div className="font-mono-tech text-xs uppercase tracking-widest text-[#F5F7FA] mb-4">
                PARAMETERS // PROPRIETARY ARCHITECTURE
              </div>
              <div className="h-px bg-[rgba(245,247,250,0.08)] my-4" />
              <p className="font-mono-tech text-[11px] text-[#929BAA]">
                Built from first principles in Melbourne, Australia.
              </p>
            </div>
          </div>
        </div>

        {/* Interactive 4-Stage Lifecycle */}
        <div className="mb-14">
          <h3 className="font-display text-2xl font-semibold text-[#F5F7FA] mb-6">
            Foundation Model Engineering Lifecycle
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
            {lifecycleStages.map((stage, idx) => (
              <button
                key={stage.code}
                onClick={() => setActiveStage(idx)}
                className={`p-5 rounded-xl border text-left transition-all ${
                  activeStage === idx
                    ? 'bg-[#191F2B] border-[#397BFF]'
                    : 'bg-[#11151D] border-[rgba(245,247,250,0.08)] hover:border-[rgba(245,247,250,0.2)]'
                }`}
              >
                <span className="font-mono-tech text-[10px] text-[#397BFF] block mb-2">{stage.code}</span>
                <span className="font-display text-base font-semibold text-[#F5F7FA]">{stage.title}</span>
              </button>
            ))}
          </div>
          <div className="bg-[#11151D] border border-[rgba(245,247,250,0.08)] rounded-xl p-6">
            <span className="font-mono-tech text-xs text-[#397BFF] block mb-2">
              {lifecycleStages[activeStage].code} // {lifecycleStages[activeStage].title.toUpperCase()}
            </span>
            <p className="text-[#929BAA] text-sm sm:text-base leading-relaxed">
              {lifecycleStages[activeStage].desc}
            </p>
          </div>
        </div>

        <button
          onClick={() => navigate('contact')}
          className="inline-flex items-center gap-2 bg-[#397BFF] hover:bg-[#2a68eb] text-[#F5F7FA] font-medium px-6 py-3.5 rounded-lg transition-colors"
        >
          <span>Inquire About Domain-Specific Models</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};

// ============================================================================
// PAGE 6: ENGINEERING (Systems & Interactive Compute-Pipeline Visualizer)
// ============================================================================
const EngineeringPage = ({ navigate }) => {
  const [pipelineStage, setPipelineStage] = useState(1);

  const stages = [
    {
      name: 'Memory Hierarchy',
      detail: 'Minimizing global memory transfers through structured cache locality and coalesced tensor access.'
    },
    {
      name: 'Kernel Tiling & Fusion',
      detail: 'Combining sequential element-wise and matrix operations into fused kernels to eliminate intermediate memory writes.'
    },
    {
      name: 'Hardware-Aware Execution',
      detail: 'Aligning computational graphs directly with parallel accelerator execution units and numerical precision modes.'
    },
    {
      name: 'Inference Orchestration',
      detail: 'Deterministic batching, memory-pool management, and predictable latency serving for production workloads.'
    }
  ];

  return (
    <div className="page-enter py-20 lg:py-28 bg-[#080A0F]">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="max-w-3xl mb-14">
          <span className="font-mono-tech text-xs tracking-[0.18em] text-[#397BFF] uppercase block mb-4">
            SYSTEMS &amp; KERNEL ENGINEERING
          </span>
          <h1 className="font-display text-4xl sm:text-6xl font-semibold text-[#F5F7FA] tracking-[-0.03em] leading-[1.08] mb-6">
            Performance Engineered Close to the Silicon.
          </h1>
          <p className="text-lg text-[#929BAA] leading-relaxed">
            Artificial intelligence is ultimately a systems engineering discipline. Vedexa builds low-level
            kernels, inference infrastructure, and hardware-aware optimizations that maximize computational
            efficiency.
          </p>
        </div>

        {/* Interactive Compute-Pipeline Visualizer */}
        <div className="bg-[#11151D] border border-[rgba(245,247,250,0.08)] rounded-2xl p-6 sm:p-10 mb-14">
          <div className="flex items-center justify-between mb-6">
            <span className="font-mono-tech text-xs text-[#397BFF] uppercase tracking-widest">
              COMPUTE-PIPELINE ORCHESTRATION VISUALIZER
            </span>
            <span className="font-mono-tech text-[11px] text-[#929BAA]">INTERACTIVE SCHEMATIC</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 mb-8">
            {stages.map((st, idx) => (
              <button
                key={st.name}
                onClick={() => setPipelineStage(idx)}
                className={`p-5 rounded-xl border text-left transition-all ${
                  pipelineStage === idx
                    ? 'bg-[#102B60]/40 border-[#397BFF] text-[#F5F7FA]'
                    : 'bg-[#080A0F] border-[rgba(245,247,250,0.08)] text-[#929BAA] hover:text-[#F5F7FA]'
                }`}
              >
                <span className="font-mono-tech text-[10px] text-[#397BFF] block mb-2">NODE 0{idx + 1}</span>
                <span className="font-display font-semibold text-sm">{st.name}</span>
              </button>
            ))}
          </div>

          <div className="bg-[#080A0F] border border-[#397BFF]/30 rounded-xl p-6">
            <h3 className="font-display text-xl font-semibold text-[#F5F7FA] mb-2">
              {stages[pipelineStage].name}
            </h3>
            <p className="text-sm sm:text-base text-[#929BAA] leading-relaxed">
              {stages[pipelineStage].detail}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              title: 'AI Inference Infrastructure',
              desc: 'Resilient serving architectures designed for high-reliability, low-overhead model execution.'
            },
            {
              title: 'Kernel-Level Engineering',
              desc: 'Custom low-level computational kernels engineered to eliminate memory bandwidth bottlenecks.'
            },
            {
              title: 'Hardware-Aware Optimization',
              desc: 'Co-designing neural operations with accelerator topologies for sustained computational efficiency.'
            }
          ].map((card) => (
            <div key={card.title} className="vedexa-card rounded-xl p-6">
              <h3 className="font-display text-xl font-semibold text-[#F5F7FA] mb-2.5">{card.title}</h3>
              <p className="text-sm text-[#929BAA] leading-relaxed">{card.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// PAGE 7: ENTERPRISE SOLUTIONS
// ============================================================================
const EnterprisePage = ({ navigate }) => (
  <div className="page-enter py-20 lg:py-28 bg-[#080A0F]">
    <div className="max-w-7xl mx-auto px-6 lg:px-8">
      <div className="max-w-3xl mb-12">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded bg-[#11151D] border border-[rgba(245,247,250,0.12)] mb-5">
          <Shield className="w-3.5 h-3.5 text-[#397BFF]" />
          <span className="font-mono-tech text-[10px] uppercase tracking-widest text-[#929BAA]">
            ARCHITECTURAL CAPABILITIES &amp; PROSPECTIVE APPLICATION DOMAINS
          </span>
        </div>
        <h1 className="font-display text-4xl sm:text-6xl font-semibold text-[#F5F7FA] tracking-[-0.03em] leading-[1.08] mb-6">
          Sovereign AI Architectures for Enterprise.
        </h1>
        <p className="text-lg text-[#929BAA] leading-relaxed">
          Vedexa’s foundational technologies are architected to support mission-critical enterprise and scientific
          environments where reliability, architectural transparency, and technological independence are paramount.
        </p>
      </div>

      <div className="bg-[#11151D] border border-[#397BFF]/25 rounded-xl p-5 mb-12 text-xs font-mono-tech text-[#929BAA] leading-relaxed">
        TRANSPARENCY NOTICE: The capability matrix below outlines prospective application domains for Vedexa’s
        research and engineering stack. These represent architectural capabilities rather than claims of verified
        third-party customer deployments.
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
        {ENTERPRISE_DOMAINS.map((domain) => (
          <div key={domain.id} className="vedexa-card rounded-xl p-7 flex flex-col justify-between">
            <div>
              <span className="font-mono-tech text-xs text-[#397BFF] block mb-3">{domain.code}</span>
              <h2 className="font-display text-xl font-semibold text-[#F5F7FA] mb-3">{domain.title}</h2>
              <p className="text-sm text-[#929BAA] leading-relaxed">{domain.desc}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-[#11151D] border border-[rgba(245,247,250,0.08)] rounded-2xl p-8 sm:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div>
          <h3 className="font-display text-2xl font-semibold text-[#F5F7FA] mb-2">
            Explore Architectural Alignment
          </h3>
          <p className="text-sm text-[#929BAA] max-w-xl">
            Discuss how Vedexa’s foundation models, neural architectures, and systems engineering can align with
            your organization’s long-term technical roadmap.
          </p>
        </div>
        <button
          onClick={() => navigate('contact')}
          className="shrink-0 inline-flex items-center gap-2 bg-[#397BFF] hover:bg-[#2a68eb] text-[#F5F7FA] font-medium px-6 py-3.5 rounded-lg transition-colors"
        >
          <span>Initiate a Conversation</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  </div>
);

// ============================================================================
// PAGE 8: CONTACT
// ============================================================================
const ContactPage = () => (
  <div className="page-enter py-20 lg:py-28 bg-[#080A0F]">
    <div className="max-w-7xl mx-auto px-6 lg:px-8">
      <div className="max-w-3xl mb-14">
        <span className="font-mono-tech text-xs tracking-[0.18em] text-[#397BFF] uppercase block mb-4">
          CONTACT VEDExA
        </span>
        <h1 className="font-display text-4xl sm:text-6xl font-semibold text-[#F5F7FA] tracking-[-0.03em] leading-[1.08] mb-6">
          Let’s Engineer What Comes Next.
        </h1>
        <p className="text-lg text-[#929BAA] leading-relaxed">
          Submit a technical inquiry to connect with Vedexa’s engineering and research leadership.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-[#11151D] border border-[rgba(245,247,250,0.08)] rounded-2xl p-7">
            <span className="font-mono-tech text-xs text-[#397BFF] uppercase tracking-widest block mb-4">
              ENGAGEMENT PROCESS
            </span>
            <div className="space-y-5">
              {[
                {
                  step: '01',
                  title: 'Inquiry Review',
                  desc: 'Every submission is reviewed directly by our technical leadership for architectural fit.'
                },
                {
                  step: '02',
                  title: 'Technical Scoping',
                  desc: 'We align on problem formulation, computational constraints, and foundational requirements.'
                },
                {
                  step: '03',
                  title: 'Architectural Alignment',
                  desc: 'Structured roadmap definition across foundation models, neural design, or systems engineering.'
                }
              ].map((item) => (
                <div key={item.step} className="flex gap-4">
                  <span className="font-mono-tech text-xs text-[#397BFF] pt-0.5">{item.step}</span>
                  <div>
                    <h3 className="font-display text-base font-semibold text-[#F5F7FA] mb-1">{item.title}</h3>
                    <p className="text-xs text-[#929BAA] leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-[#11151D] border border-[rgba(245,247,250,0.08)] rounded-2xl p-6 flex items-center gap-4">
            <MapPin className="w-5 h-5 text-[#397BFF] shrink-0" />
            <div>
              <span className="font-mono-tech text-[10px] uppercase tracking-widest text-[#929BAA] block">
                REGISTERED LOCATION
              </span>
              <span className="text-sm font-medium text-[#F5F7FA]">Melbourne, Victoria, Australia</span>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7">
          <ContactForm />
        </div>
      </div>
    </div>
  </div>
);

// ============================================================================
// MAIN APPLICATION SHELL (Navigation, Routing, Footer, Accessibility)
// ============================================================================
export default function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [techPillarParam, setTechPillarParam] = useState(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [legalModal, setLegalModal] = useState(null);
  const [reducedMotion, setReducedMotion] = useState(false);

  // Detect system prefers-reduced-motion on initial mount
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mq.matches) setReducedMotion(true);
  }, []);

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About Vedexa' },
    { id: 'technology', label: 'Technology' },
    { id: 'research', label: 'Research' },
    { id: 'models', label: 'Foundation Models' },
    { id: 'engineering', label: 'Engineering' },
    { id: 'enterprise', label: 'Enterprise' },
    { id: 'contact', label: 'Contact' }
  ];

  const navigate = (pageId, param = null) => {
    setCurrentPage(pageId);
    if (pageId === 'technology' && param) {
      setTechPillarParam(param);
    }
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' });
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'about':
        return <AboutPage navigate={navigate} />;
      case 'technology':
        return <TechnologyPage initialPillarId={techPillarParam} navigate={navigate} />;
      case 'research':
        return <ResearchPage navigate={navigate} />;
      case 'models':
        return <FoundationModelsPage navigate={navigate} />;
      case 'engineering':
        return <EngineeringPage navigate={navigate} />;
      case 'enterprise':
        return <EnterprisePage navigate={navigate} />;
      case 'contact':
        return <ContactPage />;
      case 'home':
      default:
        return <HomePage navigate={navigate} reducedMotion={reducedMotion} />;
    }
  };

  return (
    <div className={`min-h-screen flex flex-col bg-[#080A0F] text-[#F5F7FA] ${reducedMotion ? 'reduced-motion' : ''}`}>
      <GlobalStyles />

      {/* STICKY TRANSLUCENT OBSIDIAN NAVIGATION */}
      <header className="sticky top-0 z-40 bg-[#080A0F]/85 backdrop-blur-xl border-b border-[rgba(245,247,250,0.08)]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 h-20 flex items-center justify-between">
          <button
            onClick={() => navigate('home')}
            className="focus:outline-none"
            aria-label="Vedexa Home"
          >
            <VedexaLogo size={32} />
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden xl:flex items-center gap-1" aria-label="Primary Navigation">
            {navItems.map((item) => {
              const isActive = currentPage === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => navigate(item.id)}
                  className={`px-3.5 py-2 rounded-lg text-xs font-medium tracking-wide transition-colors ${
                    isActive
                      ? 'text-[#F5F7FA] bg-[#191F2B]'
                      : 'text-[#929BAA] hover:text-[#F5F7FA] hover:bg-[#11151D]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Right Controls: Motion Toggle + Mobile Menu */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => setReducedMotion((prev) => !prev)}
              className="hidden sm:inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#11151D] border border-[rgba(245,247,250,0.1)] font-mono-tech text-[11px] text-[#929BAA] hover:text-[#F5F7FA] hover:border-[#397BFF]/50 transition-colors"
              title="Toggle Motion Preference"
            >
              <Activity className="w-3.5 h-3.5 text-[#397BFF]" />
              <span>Motion: {reducedMotion ? 'Reduced' : 'On'}</span>
            </button>

            <button
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="xl:hidden p-2.5 rounded-lg bg-[#11151D] border border-[rgba(245,247,250,0.1)] text-[#F5F7FA]"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer Navigation */}
        {mobileMenuOpen && (
          <div className="xl:hidden bg-[#080A0F] border-b border-[rgba(245,247,250,0.08)] px-6 py-5 space-y-1.5">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => navigate(item.id)}
                className={`w-full text-left px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                  currentPage === item.id
                    ? 'bg-[#191F2B] text-[#397BFF]'
                    : 'text-[#929BAA] hover:bg-[#11151D] hover:text-[#F5F7FA]'
                }`}
              >
                {item.label}
              </button>
            ))}
            <div className="pt-3 border-t border-[rgba(245,247,250,0.08)]">
              <button
                onClick={() => setReducedMotion((prev) => !prev)}
                className="w-full flex items-center justify-between px-4 py-2.5 rounded-lg bg-[#11151D] font-mono-tech text-xs text-[#929BAA]"
              >
                <span>Motion Preference</span>
                <span className="text-[#397BFF]">{reducedMotion ? 'Reduced' : 'On'}</span>
              </button>
            </div>
          </div>
        )}
      </header>

      {/* MAIN CONTENT */}
      <main className="flex-1">{renderPage()}</main>

      {/* SECTION 10: FOOTER */}
      <footer className="bg-[#080A0F] border-t border-[rgba(245,247,250,0.08)] pt-16 pb-12">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[rgba(245,247,250,0.08)]">
            <div className="md:col-span-4 space-y-4">
              <VedexaLogo size={30} />
              <p className="text-sm text-[#929BAA] leading-relaxed max-w-sm">
                Deep-technology artificial intelligence research and engineering company developing foundation
                models, neural architectures, and computational systems.
              </p>
              <p className="font-mono-tech text-xs text-[#397BFF] tracking-wider uppercase pt-1">
                Ancient Wisdom. Modern Intelligence.
              </p>
            </div>

            <div className="md:col-span-2">
              <h4 className="font-mono-tech text-xs uppercase tracking-widest text-[#F5F7FA] mb-4">
                Technology
              </h4>
              <ul className="space-y-2.5 text-sm text-[#929BAA]">
                <li>
                  <button onClick={() => navigate('technology')} className="hover:text-[#F5F7FA] transition-colors">
                    Overview
                  </button>
                </li>
                <li>
                  <button onClick={() => navigate('models')} className="hover:text-[#F5F7FA] transition-colors">
                    Foundation Models
                  </button>
                </li>
                <li>
                  <button onClick={() => navigate('engineering')} className="hover:text-[#F5F7FA] transition-colors">
                    Engineering
                  </button>
                </li>
              </ul>
            </div>

            <div className="md:col-span-2">
              <h4 className="font-mono-tech text-xs uppercase tracking-widest text-[#F5F7FA] mb-4">
                Research
              </h4>
              <ul className="space-y-2.5 text-sm text-[#929BAA]">
                <li>
                  <button onClick={() => navigate('research')} className="hover:text-[#F5F7FA] transition-colors">
                    R&amp;D Frontiers
                  </button>
                </li>
                <li>
                  <button onClick={() => navigate('enterprise')} className="hover:text-[#F5F7FA] transition-colors">
                    Enterprise Domains
                  </button>
                </li>
              </ul>
            </div>

            <div className="md:col-span-2">
              <h4 className="font-mono-tech text-xs uppercase tracking-widest text-[#F5F7FA] mb-4">
                Company
              </h4>
              <ul className="space-y-2.5 text-sm text-[#929BAA]">
                <li>
                  <button onClick={() => navigate('about')} className="hover:text-[#F5F7FA] transition-colors">
                    About Vedexa
                  </button>
                </li>
                <li>
                  <button onClick={() => navigate('contact')} className="hover:text-[#F5F7FA] transition-colors">
                    Contact
                  </button>
                </li>
              </ul>
            </div>

            <div className="md:col-span-2">
              <h4 className="font-mono-tech text-xs uppercase tracking-widest text-[#F5F7FA] mb-4">
                Legal
              </h4>
              <ul className="space-y-2.5 text-sm text-[#929BAA]">
                <li>
                  <button
                    onClick={() => setLegalModal('privacy')}
                    className="hover:text-[#F5F7FA] transition-colors"
                  >
                    Privacy Policy
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => setLegalModal('terms')}
                    className="hover:text-[#F5F7FA] transition-colors"
                  >
                    Terms of Service
                  </button>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#929BAA] font-mono-tech">
            <p>© 2026 Vedexa. All rights reserved. Registered in Melbourne, Victoria, Australia.</p>
            <button
              onClick={() => setReducedMotion((prev) => !prev)}
              className="hover:text-[#F5F7FA] transition-colors"
            >
              Motion: {reducedMotion ? 'Reduced' : 'On'}
            </button>
          </div>
        </div>
      </footer>

      {/* LEGAL MODALS */}
      <LegalModal type={legalModal} onClose={() => setLegalModal(null)} />
    </div>
  );
}