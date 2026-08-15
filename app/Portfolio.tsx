"use client";

import { useEffect, useMemo, useRef, useState } from "react";

type Project = {
  name: string;
  summary: string;
  tags: string[];
  source: string;
  demo?: string;
  category: "ML systems" | "Platforms" | "Product";
};

const experience = [
  {
    company: "Sprouts AI",
    role: "Software Engineer (Machine Learning)",
    meta: "Chicago, IL · Mar 2025 — Present",
    bullets: [
      "Improved candidate-job matching accuracy by 35% by deploying classification and ranking models with novel feature engineering and embedding-based signals in Python and scikit-learn.",
      "Achieved sub-second real-time decisioning for 1K+ daily users via end-to-end ML inference pipelines in Python, FastAPI, PostgreSQL, and Kafka.",
      "Scaled ingestion, cleansing, and feature transformation of high-volume candidate and document data by designing Spark-style distributed processing workflows integrated with Kafka event streaming and FastAPI microservices.",
      "Cut fraudulent and bot-driven submissions by investigating adversarial trends and abuse behavior patterns with clustering and anomaly detection over production metrics, shipping agile logic changes to decision points.",
      "Accelerated ML adoption by engaging business teams to translate requirements into technical solutions and distilling complex analyses into concise executive takeaways.",
    ],
  },
  {
    company: "Resilience Inc",
    role: "Software Engineer (Data and Machine Learning)",
    meta: "Chicago, IL · Aug 2023 — Mar 2025",
    bullets: [
      "Boosted student engagement by 40% by building regression and classification models for ML-driven personalization and deploying them through Python backend services serving 10K+ users.",
      "Cut page load time 30% by re-architecting real-time decisioning APIs and optimizing SQL queries on relational databases.",
      "Improved learning content targeting by applying clustering and statistical analysis to user behavior patterns, extracting business insights that guided product roadmap decisions.",
      "Ensured operational and business metric health by monitoring production decision points with automated model evaluation, A/B testing, and CI/CD-driven alerting.",
      "Enabled data-driven decisions by building batch data pipelines for product analytics and model evaluation, communicating results of analyses to business partners.",
    ],
  },
  {
    company: "Tata Steel",
    role: "Software Engineer (Backend and Data Platform)",
    meta: "Apr 2018 — Aug 2023",
    bullets: [
      "Reduced manual processing time 60% and raised throughput by building Scala and Spark transformation and aggregation pipelines with Spark SQL, DataFrames, partitioning, and caching over large operational datasets.",
      "Improved reliability of production batch processing on Hadoop and HDFS by resolving data skew, partition sizing, executor memory, and shuffle overhead, with retries, job monitoring, and failure recovery.",
      "Achieved 99.99% uptime and 40% faster API response by architecting Java and Python microservices integrating SQL databases with batch decisioning pipelines.",
      "Strengthened security and fraud prevention by engineering risk signals from access logs, flagging anomalous behavior such as credential failures and session anomalies for investigation.",
      "Drove executive alignment by distilling complex statistical analyses into business-focused takeaways and presenting operational metric health to leadership.",
    ],
  },
];

const projects: Project[] = [
  { name: "Real-Time Stock Market Analysis", summary: "A streaming market-data pipeline that turns live events into structured signals for anomaly detection and rapid decisions.", tags: ["Python", "Spark", "Kafka"], source: "https://github.com/devthedevil/Realtime-Stock-Market-Analysis", category: "ML systems" },
  { name: "TradeSentinel", summary: "An AI risk analytics platform that engineers behavioral signals and presents monitored decisions through a production interface.", tags: ["scikit-learn", "FastAPI", "PostgreSQL"], source: "https://github.com/devthedevil/tradesentinel", demo: "https://tradesentinel.vercel.app/", category: "ML systems" },
  { name: "AskMyStore", summary: "A LangGraph-orchestrated assistant that routes intent through tools and grounded catalogue context.", tags: ["LangGraph", "Agents", "RAG"], source: "https://github.com/devthedevil/AskMyStore", demo: "https://ask-my-store.vercel.app/", category: "ML systems" },
  { name: "LangChain Chat with Search", summary: "A retrieval-aware conversational system combining model reasoning with current search context.", tags: ["LangChain", "Python", "Search"], source: "https://github.com/devthedevil/LangChain-Chat-with-Search", category: "ML systems" },
  { name: "AgentFlow", summary: "A composable orchestration workspace built around explicit model, tool, and execution flows.", tags: ["Agents", "SDK", "Orchestration"], source: "https://github.com/devthedevil/openAI-Agent-SDK", category: "ML systems" },
  { name: "MCP", summary: "Experiments connecting intelligent applications to tools and structured context through Model Context Protocol.", tags: ["MCP", "AI", "Tools"], source: "https://github.com/devthedevil/MCP", category: "ML systems" },
  { name: "CME MDP 3.0 Feed Handler", summary: "A modern C++ multicast engine built for high-throughput UDP packet processing and deterministic market-data handling.", tags: ["C++", "Networking", "Concurrency"], source: "https://github.com/devthedevil/CME-Multicast-Market-Data-Feed-Handler-C-", category: "Platforms" },
  { name: "Experimental Operating System", summary: "A bootable operating system implementing scheduling, memory management, system calls, and a file system from first principles.", tags: ["C", "OS", "Systems"], source: "https://github.com/devthedevil/EXPOS", category: "Platforms" },
  { name: "Character Device Driver", summary: "A Linux character driver exploring kernel interfaces, memory boundaries, and user-space communication.", tags: ["C", "Linux", "Kernel"], source: "https://github.com/devthedevil/Character-Device-Driver", category: "Platforms" },
  { name: "16-Bit RISC Processor", summary: "A processor datapath, control unit, and instruction model connecting software behavior to hardware execution.", tags: ["Verilog", "Hardware", "Architecture"], source: "https://github.com/devthedevil/Hardware-lab", category: "Platforms" },
  { name: "Voting App on Kubernetes", summary: "A multi-service voting application deployed with orchestration, scaling, and service discovery.", tags: ["Kubernetes", "DevOps", "Distributed"], source: "https://github.com/devthedevil/Kubernetes-K8", category: "Platforms" },
  { name: "oxide-hv", summary: "A Rust hypervisor experiment focused on safe systems programming and low-level execution boundaries.", tags: ["Rust", "Virtualization", "Systems"], source: "https://github.com/devthedevil/oxide-hv", demo: "https://oxide-hv.vercel.app/", category: "Platforms" },
  { name: "Pitch Perfect", summary: "A native iOS audio experience built around reliable state transitions and responsive interaction.", tags: ["Swift", "iOS", "Audio"], source: "https://github.com/devthedevil/Pitch_Perfect", category: "Product" },
  { name: "STRANGERS", summary: "A responsive social web experience focused on expressive interaction and a polished React interface.", tags: ["React", "Web", "UX"], source: "https://github.com/devthedevil/Strangers", demo: "https://strangers-react.vercel.app/", category: "Product" },
  { name: "Hire Loop", summary: "A hiring workflow product that turns candidate signals into a focused decision experience.", tags: ["Full stack", "Product", "Web"], source: "https://github.com/devthedevil/hireloop", category: "Product" },
  { name: "Tic Tac Toe", summary: "A native Android game centered on explicit state, deterministic rules, and clean mobile interaction.", tags: ["Android", "Java", "Mobile"], source: "https://github.com/devthedevil/TicTacToe-Game", category: "Product" },
];

const loop = [
  { n: "01", label: "Signal", detail: "Observe behavior, events, and outcomes without losing context." },
  { n: "02", label: "Features", detail: "Turn raw inputs into useful, traceable evidence." },
  { n: "03", label: "Model", detail: "Select the simplest method that earns its complexity." },
  { n: "04", label: "Decision", detail: "Serve a fast, reliable result where it can help." },
  { n: "05", label: "Learn", detail: "Evaluate drift, quality, and impact—then improve the system." },
];

const changingWords = ["measurable", "resilient", "responsible", "useful"];

function Arrow() { return <span aria-hidden="true">↗</span>; }

function SectionTitle({ index, eyebrow, title, copy }: { index: string; eyebrow: string; title: string; copy: string }) {
  return <header className="section-title reveal"><div><span>{index}</span><p>{eyebrow}</p></div><h2>{title}</h2><p className="section-copy">{copy}</p></header>;
}

function SignalField() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    let frame = 0;
    let raf = 0;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const nodes = Array.from({ length: 34 }, (_, i) => ({
      x: ((i * 47) % 97) / 100,
      y: ((i * 71) % 89) / 100,
      phase: i * 0.67,
      r: 1.2 + (i % 4) * 0.65,
    }));
    const resize = () => {
      const box = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(box.width * dpr));
      canvas.height = Math.max(1, Math.floor(box.height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    const draw = () => {
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      const t = reduced ? 0.8 : frame * 0.012;
      ctx.clearRect(0, 0, w, h);
      const glow = ctx.createRadialGradient(w * 0.7, h * 0.34, 0, w * 0.7, h * 0.34, w * 0.58);
      glow.addColorStop(0, "rgba(152,255,117,.17)");
      glow.addColorStop(0.45, "rgba(120,102,255,.10)");
      glow.addColorStop(1, "rgba(5,8,14,0)");
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, w, h);
      const pts = nodes.map((n) => ({ x: n.x * w + Math.sin(t + n.phase) * 9, y: n.y * h + Math.cos(t * 0.8 + n.phase) * 7, ...n }));
      for (let i = 0; i < pts.length; i++) {
        for (let j = i + 1; j < pts.length; j++) {
          const dx = pts[i].x - pts[j].x;
          const dy = pts[i].y - pts[j].y;
          const d = Math.hypot(dx, dy);
          if (d < 120) {
            ctx.strokeStyle = `rgba(170,184,216,${(1 - d / 120) * 0.16})`;
            ctx.lineWidth = 0.7;
            ctx.beginPath();
            ctx.moveTo(pts[i].x, pts[i].y);
            ctx.lineTo(pts[j].x, pts[j].y);
            ctx.stroke();
          }
        }
      }
      pts.forEach((p, i) => {
        const active = i % 7 === 0;
        ctx.fillStyle = active ? "#9aff70" : i % 5 === 0 ? "#8f7cff" : "rgba(222,230,247,.65)";
        ctx.beginPath();
        ctx.arc(p.x, p.y, active ? p.r + Math.sin(t * 2 + p.phase) * 1.5 : p.r, 0, Math.PI * 2);
        ctx.fill();
      });
      frame += 1;
      if (!reduced) raf = requestAnimationFrame(draw);
    };
    resize();
    draw();
    const observer = new ResizeObserver(() => { resize(); if (reduced) draw(); });
    observer.observe(canvas);
    return () => { observer.disconnect(); cancelAnimationFrame(raf); };
  }, []);
  return <canvas ref={ref} className="signal-canvas" aria-label="Animated network of machine-learning signals flowing through a decision system" />;
}

export default function Portfolio() {
  const [word, setWord] = useState(0);
  const [activeLoop, setActiveLoop] = useState(2);
  const [filter, setFilter] = useState("All");

  useEffect(() => {
    const id = window.setInterval(() => setWord((v) => (v + 1) % changingWords.length), 2200);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => entries.forEach((entry) => entry.isIntersecting && entry.target.classList.add("visible")), { threshold: 0.12 });
    document.querySelectorAll(".reveal").forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, [filter]);

  const shown = useMemo(() => filter === "All" ? projects : projects.filter((project) => project.category === filter), [filter]);
  const filters = ["All", "ML systems", "Platforms", "Product"];

  return <main id="top">
    <a className="skip" href="#work">Skip to selected work</a>
    <nav className="nav" aria-label="Primary navigation">
      <a className="mark" href="#top" aria-label="Dev Kumar home">DK<i /></a>
      <div className="nav-links"><a href="#loop">Operating loop</a><a href="#experience">Experience</a><a href="#work">Projects</a></div>
      <a className="nav-connect" href="mailto:devkumar.dklv@gmail.com">Connect <Arrow /></a>
    </nav>

    <section className="hero">
      <div className="hero-copy reveal visible">
        <p className="eyebrow"><i /> MACHINE LEARNING · PRODUCTION SYSTEMS</p>
        <h1>Models matter.<br /><em>Outcomes matter more.</em></h1>
        <p className="hero-intro">I build end-to-end machine learning systems that turn complex signals into fast, dependable decisions—from data and feature engineering to evaluation, deployment, and continuous learning.</p>
        <div className="hero-actions"><a className="button primary" href="#work">Explore systems <Arrow /></a><a className="resume-link" href="Dev-Kumar-Resume.docx" download>Resume ↓</a></div>
      </div>
      <div className="observatory reveal visible">
        <SignalField />
        <div className="observatory-head"><span>LIVE DECISION FIELD</span><span><i /> OBSERVING</span></div>
        <div className="inference-card"><span>INFERENCE / RANKING</span><strong>0.874</strong><p>confidence</p><div><i style={{ width: "87.4%" }} /></div></div>
        <div className="drift-card"><span>FEATURE HEALTH</span><div className="mini-bars"><i /><i /><i /><i /><i /><i /><i /></div><b>stable distribution</b></div>
        <div className="latency-pill"><i /> p95&nbsp; 184 ms</div>
        <div className="trace-pill">decision_id&nbsp; 7C21</div>
      </div>
      <div className="hero-status reveal visible"><span>BUILD SYSTEMS THAT STAY</span><strong key={changingWords[word]}>{changingWords[word]}.</strong><div><a href="https://github.com/devthedevil" target="_blank" rel="noreferrer">GitHub ↗</a><a href="https://leetcode.com/u/dev_kumar_dklv/" target="_blank" rel="noreferrer">LeetCode ↗</a></div></div>
    </section>

    <section className="impact" aria-label="Selected impact metrics">
      <article className="reveal"><span>MODEL QUALITY</span><strong>+35%</strong><p>matching accuracy</p></article>
      <article className="reveal"><span>PERSONALIZATION</span><strong>+40%</strong><p>student engagement</p></article>
      <article className="reveal"><span>DATA OPERATIONS</span><strong>−60%</strong><p>manual processing</p></article>
      <article className="reveal"><span>PLATFORM RELIABILITY</span><strong>99.99%</strong><p>production uptime</p></article>
    </section>

    <section className="section loop-section" id="loop">
      <SectionTitle index="01" eyebrow="The operating loop" title="Learning is a system behavior." copy="A useful model is not a notebook artifact. It is a living loop with traceable inputs, explicit trade-offs, reliable serving, and a disciplined path back from outcomes to improvement." />
      <div className="loop-map reveal" role="group" aria-label="Interactive machine learning operating loop">
        <div className="loop-track"><i style={{ width: `${activeLoop * 25}%` }} /></div>
        {loop.map((item, index) => <button key={item.n} className={activeLoop === index ? "active" : ""} onClick={() => setActiveLoop(index)} aria-pressed={activeLoop === index}>
          <span>{item.n}</span><b>{item.label}</b><small>{item.detail}</small>
        </button>)}
      </div>
      <div className="principles">
        <article className="reveal"><span>01 / EVIDENCE</span><h3>Measure before optimizing.</h3><p>Define the outcome, establish a baseline, and make model quality visible alongside latency, reliability, and cost.</p><div className="sparkline"><i /><i /><i /><i /><i /><i /><i /><i /></div></article>
        <article className="reveal"><span>02 / JUDGMENT</span><h3>Complexity must earn its place.</h3><p>Choose methods by the problem they solve—not by novelty—and preserve a clear explanation of every trade-off.</p><div className="decision-scale"><i /><b>signal</b><b>cost</b></div></article>
        <article className="reveal"><span>03 / STEWARDSHIP</span><h3>Keep learning after launch.</h3><p>Watch distributions, inspect failures, protect boundaries, and turn production feedback into the next careful iteration.</p><div className="orbit"><i /><i /><i /><b>↻</b></div></article>
      </div>
    </section>

    <section className="section experience" id="experience">
      <SectionTitle index="02" eyebrow="Experience" title="Eight years from data to decisions." copy="Fifteen outcomes across predictive modeling, real-time inference, distributed data processing, production reliability, experimentation, and cross-functional delivery." />
      <div className="timeline">{experience.map((job, jobIndex) => <article className="job reveal" key={job.company}>
        <div className="job-rail"><span>0{jobIndex + 1}</span><i /></div>
        <div className="job-body"><header><div><h3>{job.company}</h3><p>{job.role}</p></div><time>{job.meta}</time></header>
          <ol>{job.bullets.map((bullet, index) => <li key={bullet}><span>{String(index + 1).padStart(2, "0")}</span><p>{bullet}</p></li>)}</ol>
        </div>
      </article>)}</div>
    </section>

    <section className="section work" id="work">
      <SectionTitle index="03" eyebrow="Selected builds" title="Curiosity, made concrete." copy="Sixteen projects spanning machine learning, agent orchestration, real-time data, distributed infrastructure, operating systems, hardware, and product engineering." />
      <div className="filters" aria-label="Project filters">{filters.map((item) => <button key={item} className={filter === item ? "active" : ""} onClick={() => setFilter(item)}>{item}{item === "All" && <span>{projects.length}</span>}</button>)}</div>
      <div className="project-grid">{shown.map((project, index) => <article className="project reveal" key={project.name}>
        <div className="project-meta"><span>{String(index + 1).padStart(2, "0")}</span><i /><small>{project.category}</small></div>
        <h3>{project.name}</h3><p>{project.summary}</p>
        <div className="tags">{project.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
        <div className="project-links"><a href={project.source} target="_blank" rel="noreferrer">SourceCode <Arrow /></a>{project.demo && <a href={project.demo} target="_blank" rel="noreferrer">Technical Demo <Arrow /></a>}</div>
      </article>)}</div>
    </section>

    <section className="section research">
      <SectionTitle index="04" eyebrow="Research & practice" title="Test the idea. Share the evidence." copy="Research sharpens the question; implementation exposes the trade-offs; deliberate practice keeps the fundamentals close." />
      <div className="research-grid">
        <article className="paper reveal"><div className="matrix" aria-hidden="true">{Array.from({ length: 25 }, (_, i) => <i key={i} style={{ opacity: 0.16 + ((i * 7) % 10) / 13 }} />)}</div><div><span>PUBLISHED / IEEE</span><h3>Comparative Study of Movie Recommendation Systems</h3><p>Feature engineering, evaluation discipline, and recommendation trade-offs explored through a quantitative comparison.</p><div className="paper-links"><a href="https://ieeexplore.ieee.org/document/10094480" target="_blank" rel="noreferrer">Paper ↗</a><a href="https://github.com/devthedevil/Comparative-Study-of-Movie-Recommendation-System/blob/main/Netflix_Movie.ipynb" target="_blank" rel="noreferrer">SourceCode ↗</a><a href="https://drive.google.com/file/d/1rayr6Cht6quyLUJOXWOAcBi_rxQp2Ol0/view" target="_blank" rel="noreferrer">Certificate ↗</a></div></div></article>
        <article className="practice reveal"><span>DAILY PRACTICE</span><h3>Fundamentals compound.</h3><div className="practice-orbit"><i /><i /><i /><b>DSA</b></div><a href="https://leetcode.com/u/dev_kumar_dklv/" target="_blank" rel="noreferrer">View LeetCode <Arrow /></a></article>
      </div>
    </section>

    <section className="section closing">
      <div className="closing-field" aria-hidden="true"><i /><i /><i /><i /></div>
      <p className="eyebrow"><i /> READY FOR THE NEXT HARD PROBLEM</p>
      <h2>Build the model.<br /><em>Own the outcome.</em></h2>
      <p>My favorite work lives where rigorous analysis meets production reality—systems that learn, explain their behavior, and become more useful with every careful iteration.</p>
      <div className="closing-actions"><a className="button light" href="mailto:devkumar.dklv@gmail.com">devkumar.dklv@gmail.com <Arrow /></a><a className="resume-link" href="https://github.com/devthedevil" target="_blank" rel="noreferrer">GitHub ↗</a></div>
    </section>
  </main>;
}
