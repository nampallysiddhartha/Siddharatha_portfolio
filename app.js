(() => {
'use strict';
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const NS = 'http://www.w3.org/2000/svg';
const el = (n, a = {}, p) => { const e = document.createElementNS(NS, n); for (const k in a) e.setAttribute(k, a[k]); p && p.appendChild(e); return e; };
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ------------------------------------------------------------------ DATA (from resume) */
const IMPACT = [
  { id: 'lat',  co: 'walmart', v: 35, t: 'Lower end-to-end data latency', d: 'Enterprise ETL/ELT pipelines on Azure Data Factory, Databricks, PySpark and SQL for scalable batch processing.', tag: 'Walmart · Azure' },
  { id: 'acc',  co: 'walmart', v: 40, t: 'Better downstream reporting accuracy', d: 'Reusable data quality, validation, reconciliation and integrity checks in Python across analytics datasets.', tag: 'Walmart · Data quality' },
  { id: 'dec',  co: 'walmart', v: 25, t: 'Faster business decision-making', d: 'Near-real-time pipelines feeding Power BI dashboards and KPI reporting, improving data availability.', tag: 'Walmart · Streaming + BI' },
  { id: 'cost', co: 'walmart', v: 15, t: 'Lower cloud compute costs', d: 'Analytics workloads migrated to Azure Synapse Serverless Pools with partitioning, pruning and caching.', tag: 'Walmart · Synapse' },
  { id: 'run',  co: 'digi',    v: 30, t: 'Shorter job runtimes', d: 'ETL on AWS Glue, Lambda and EMR with PySpark, using Spark parallel processing.', tag: 'Digi Yoda · AWS' },
  { id: 'rs',   co: 'digi',    v: 40, t: 'Faster Amazon Redshift queries', d: 'Query tuning and warehouse optimization across analytical data processing operations.', tag: 'Digi Yoda · Redshift' },
  { id: 'rel',  co: 'digi',    v: 20, t: 'Higher system reliability', d: 'CloudWatch monitoring, logging, error handling, failure recovery and SLA monitoring in production.', tag: 'Digi Yoda · Reliability' },
  { id: 'man',  co: 'proj',    v: 50, t: 'Less manual effort', d: 'Enterprise Sales Data Platform: PySpark, Airflow DAGs and Databricks automate transformations, with SLA monitoring and failure alerts.', tag: 'Project · Sales platform' },
  { id: 'qry',  co: 'proj',    v: 40, t: 'Shorter query execution time', d: 'Partition pruning, caching and serverless patterns while lowering overall cloud infrastructure spend.', tag: 'Project · Cost & performance' },
];
const COLORS = { walmart: ['#22d3ee', '#818cf8'], digi: ['#34d399', '#22d3ee'], proj: ['#fbbf24', '#f472b6'] };

const CLOUD = {
  azure: [
    { n: 'Sources', s: 'APIs · CSV · JSON', h: 'Ingestion frameworks', p: 'Python ingestion frameworks handle APIs, CSV and JSON with schema enforcement, error handling and recovery for reliable incoming datasets.', t: ['Python', 'Schema enforcement', 'Error handling', 'Recovery'] },
    { n: 'Orchestrate', s: 'Azure Data Factory', h: 'Enterprise ETL/ELT', p: 'Pipelines designed in Azure Data Factory power scalable batch processing and cut end-to-end data latency by 35%.', t: ['Azure Data Factory', 'Batch processing', '35% lower latency'] },
    { n: 'Transform', s: 'Databricks · PySpark', h: 'Spark processing', p: 'Datasets processed with Apache Spark, Pandas and PySpark, applying Medallion Architecture and data modeling.', t: ['Azure Databricks', 'PySpark', 'Pandas', 'Medallion'] },
    { n: 'Store', s: 'ADLS · Blob', h: 'Lake storage', p: 'Raw to curated layers live in Azure Data Lake Storage and Blob Storage.', t: ['ADLS', 'Blob Storage', 'Data modeling'] },
    { n: 'Serve', s: 'Synapse Serverless', h: 'Cost-aware analytics', p: 'Workloads migrated to Synapse Serverless Pools; partitioning, pruning, caching and query optimization reduced compute costs by 15%.', t: ['Azure Synapse', 'Partition pruning', 'Caching', '15% lower cost'] },
    { n: 'Report', s: 'Power BI · Monitor', h: 'Dashboards and reliability', p: 'Near-real-time pipelines support Power BI KPI dashboards. Azure Monitor tracks SLAs, logs and performance.', t: ['Power BI', 'KPI reporting', 'Azure Monitor', 'SLA monitoring'] },
  ],
  aws: [
    { n: 'Sources', s: 'Batch + streams', h: 'Cloud data integration', p: 'Supported cloud integration across Amazon S3 and Kinesis for batch and streaming ingestion.', t: ['Amazon S3', 'Amazon Kinesis', 'Batch', 'Streaming'] },
    { n: 'Ingest', s: 'S3 · Kinesis', h: 'Scalable ingestion', p: 'Scalable ingestion and transformation feeding analytics-oriented warehousing workflows.', t: ['Amazon S3', 'Kinesis', 'Ingestion'] },
    { n: 'Transform', s: 'Glue · EMR · Lambda', h: 'Spark ETL', p: 'ETL on AWS Glue, Lambda and EMR with Python and PySpark; Spark parallel processing reduced job runtimes by 30%.', t: ['AWS Glue', 'Amazon EMR', 'AWS Lambda', '30% faster jobs'] },
    { n: 'Orchestrate', s: 'Apache Airflow', h: 'DAG automation', p: 'Airflow DAGs, scheduling and dependency management automated daily reporting and recurring processing.', t: ['Apache Airflow', 'DAGs', 'Scheduling', 'Dependencies'] },
    { n: 'Warehouse', s: 'Amazon Redshift', h: 'Query tuning', p: 'Query tuning and warehouse optimization improved Redshift query performance by 40%.', t: ['Amazon Redshift', 'Query tuning', '40% faster queries'] },
    { n: 'Monitor', s: 'CloudWatch', h: 'Production reliability', p: 'CloudWatch monitoring, logging, error handling, failure recovery and SLA monitoring raised system reliability by 20%.', t: ['CloudWatch', 'Failure recovery', 'SLA monitoring', '20% more reliable'] },
  ],
};

const TL = [ // newest first; start/end are [year, month]
  { type: 'Work', col: '#22d3ee', start: [2024, 7], end: null, role: 'Data Engineer', org: 'Walmart', note: 'Contract via Skyler Info Systems · Remote',
    kpis: [[35, 'lower latency'], [40, 'better accuracy'], [25, 'faster decisions'], [15, 'lower compute cost']],
    stack: ['Azure Data Factory', 'Databricks', 'PySpark', 'Synapse', 'ADLS', 'Power BI'] },
  { type: 'Education', col: '#fbbf24', start: [2022, 8], end: [2024, 5], role: 'M.S. in Business Analytics', org: 'University of North Texas', note: 'Denton, TX',
    kpis: [], stack: ['Business Analytics'] },
  { type: 'Work', col: '#34d399', start: [2020, 7], end: [2022, 8], role: 'Data Engineer', org: 'Digi Yoda', note: 'Remote',
    kpis: [[30, 'shorter job runtimes'], [40, 'faster Redshift queries'], [20, 'higher reliability']],
    stack: ['AWS Glue', 'EMR', 'Lambda', 'Airflow', 'Redshift', 'CloudWatch'] },
  { type: 'Education', col: '#818cf8', start: [2016, 6], end: [2020, 5], role: 'B.E. in Electronics & Communication Engineering', org: 'Vaagdevi College of Engineering', note: 'India',
    kpis: [], stack: ['Electronics & Communication'] },
];

/* ------------------------------------------------------------------ GENERIC: nav, progress, reveal, counters */
const nav = $('#nav'), prog = $('#progress');
addEventListener('scroll', () => {
  nav.classList.toggle('solid', scrollY > 30);
  const h = document.documentElement;
  prog.style.width = (scrollY / (h.scrollHeight - h.clientHeight) * 100) + '%';
}, { passive: true });
$('#yr').textContent = new Date().getFullYear();

function countUp(node) {
  const to = +node.dataset.count, suf = node.dataset.suffix || '';
  if (reduce) { node.textContent = to + suf; return; }
  const t0 = performance.now(), dur = 1400;
  const f = t => { const p = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - p, 3); node.textContent = Math.round(to * e) + suf; if (p < 1) requestAnimationFrame(f); };
  requestAnimationFrame(f);
}
const io = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return;
  e.target.classList.add('in');
  $$('[data-count]', e.target).forEach(countUp);
  if (e.target.matches('[data-count]')) countUp(e.target);
  e.target.dispatchEvent(new CustomEvent('seen'));
  io.unobserve(e.target);
}), { threshold: .18 });
$$('.reveal,.hero-stats').forEach(n => io.observe(n));

/* ------------------------------------------------------------------ HERO CANVAS */
(function holoCore() {
  const box = $('#core'), cv = $('#coreCanvas'), x = cv.getContext('2d');
  const card = $('#coreCard'), nameEl = $('#coreName'), metaEl = $('#coreMeta');
  const CC = { lang: ['Language', '#22d3ee'], big: ['Big data', '#f472b6'], orch: ['Orchestration', '#fbbf24'], az: ['Azure', '#818cf8'], aws: ['AWS', '#fb923c'], db: ['Analytics', '#34d399'], ops: ['DevOps', '#94a3b8'] };
  const RN = ['Walmart', 'Digi Yoda', 'Projects'];
  // [name, category, Walmart, Digi Yoda, Projects]: from the resume
  const T = [
    ['PySpark', 'big', 1, 1, 1], ['Python', 'lang', 1, 1, 0], ['Azure Data Factory', 'az', 1, 0, 0], ['AWS Glue', 'aws', 0, 1, 0],
    ['Apache Airflow', 'orch', 0, 1, 1], ['Databricks', 'az', 1, 0, 1], ['SQL', 'lang', 1, 1, 0], ['Kafka', 'big', 0, 0, 1],
    ['Synapse', 'az', 1, 0, 1], ['Redshift', 'aws', 0, 1, 0], ['Kinesis', 'aws', 0, 1, 1], ['Power BI', 'db', 1, 0, 1],
    ['ADLS', 'az', 1, 0, 1], ['EMR', 'aws', 0, 1, 0], ['Pandas', 'lang', 1, 1, 0], ['Lambda', 'aws', 0, 1, 0],
    ['Snowflake', 'db', 0, 0, 0], ['Docker', 'ops', 0, 1, 0], ['Terraform', 'ops', 0, 1, 0], ['Scala', 'lang', 0, 0, 0],
  ];
  const fib = (i, n) => { const y = 1 - 2 * (i + .5) / n, r = Math.sqrt(1 - y * y), th = i * 2.39996; return [Math.cos(th) * r, y, Math.sin(th) * r]; };
  const hexA = (h, a) => h + Math.round(Math.max(0, Math.min(1, a)) * 255).toString(16).padStart(2, '0');
  const N = T.map((t, i) => ({ n: t[0], c: t[1], r: t.slice(2), v: fib(i, T.length) }));
  const DOTS = Array.from({ length: 420 }, (_, i) => fib(i, 420));
  const E = [];
  N.forEach((a, i) => N.map((b, j) => [j, Math.hypot(a.v[0] - b.v[0], a.v[1] - b.v[1], a.v[2] - b.v[2])]).filter(q => q[0] !== i)
    .sort((p, q) => p[1] - q[1]).slice(0, 2).forEach(([j]) => { if (!E.some(e => (e[0] === j && e[1] === i) || (e[0] === i && e[1] === j))) E.push([i, j]); }));

  let lastPN = [], W = 0, H = 0, ry = .6, rx = .35, vy = .0025, hov = -1, pin = -1, feat = 0, featT = 0, visible = true, last = 0, born = reduce ? 1 : 0;
  const m = { x: -1e4, y: -1e4, in: false, down: false, px: 0, moved: 0 };

  function size() {
    const d = Math.min(devicePixelRatio || 1, 2); W = box.clientWidth; H = box.clientHeight;
    cv.width = W * d; cv.height = H * d; x.setTransform(d, 0, 0, d, 0, 0);
  }
  function showCard(i) {
    const t = N[i], roles = RN.filter((_, j) => t.r[j]);
    if (nameEl.textContent === t.n) return;
    card.classList.add('out');
    clearTimeout(showCard.t);
    showCard.t = setTimeout(() => {
      card.style.setProperty('--cc', CC[t.c][1]);
      nameEl.textContent = t.n;
      metaEl.textContent = CC[t.c][0] + ' · ' + (roles.length ? roles.join(' · ') : 'core skill');
      card.classList.remove('out');
    }, 160);
  }

  function frame(ts) {
    requestAnimationFrame(frame);
    const dt = Math.min(64, ts - (last || ts)); last = ts;
    if (!visible || !W) return;
    born = Math.min(1, born + dt / 1800);
    const e = 1 - Math.pow(1 - born, 3);
    if (!m.down) vy += ((reduce ? 0 : .0022) - vy) * .02;
    ry += vy * dt / 16.7;
    rx += ((m.in ? .2 + (m.y / H) * .5 : .35 + Math.sin(ts * .0004) * .08) - rx) * .04;
    const R = Math.min(W * .4, H * .38) * (.6 + .4 * e), cx = W / 2, cy = H * .46;
    const cr = Math.cos(ry), sr = Math.sin(ry), ct = Math.cos(rx), st = Math.sin(rx);
    const P = v => { const X = v[0] * cr + v[2] * sr, Z = -v[0] * sr + v[2] * cr, Y = v[1] * ct - Z * st, Z2 = v[1] * st + Z * ct, k = 1 + Z2 * .18; return [cx + X * R * k, cy + Y * R * k, Z2]; };
    x.clearRect(0, 0, W, H);

    // core
    const pr = 1 + Math.sin(ts * .003) * .08;
    let g = x.createRadialGradient(cx, cy, 0, cx, cy, R * .6 * pr);
    g.addColorStop(0, 'rgba(255,255,255,.95)'); g.addColorStop(.1, 'rgba(34,211,238,.75)'); g.addColorStop(.45, 'rgba(129,140,248,.2)'); g.addColorStop(1, 'rgba(129,140,248,0)');
    x.globalAlpha = e; x.fillStyle = g; x.beginPath(); x.arc(cx, cy, R * .6 * pr, 0, 6.283); x.fill();
    // orbit rings
    [[1.2, .35, [2, 8]], [1.34, .12, [34, 16]], [1.48, .07, [1, 12]]].forEach(([f, a, dash], i) => {
      x.save(); x.translate(cx, cy); x.rotate(ts * .00025 * (i % 2 ? -1 : 1) - .18); x.setLineDash(dash);
      x.strokeStyle = `rgba(34,211,238,${a})`; x.lineWidth = 1; x.beginPath(); x.ellipse(0, 0, R * f, R * f * .28, 0, 0, 6.283); x.stroke();
      if (i === 0) { const a2 = ts * .0009; x.setLineDash([]); x.fillStyle = '#a5f3fc'; x.shadowColor = '#22d3ee'; x.shadowBlur = 12; x.beginPath(); x.arc(Math.cos(a2) * R * f, Math.sin(a2) * R * f * .28, 2.4, 0, 6.283); x.fill(); x.shadowBlur = 0; }
      x.restore();
    });
    x.setLineDash([]);
    // shell of points with a scanning beam
    const scan = Math.sin(ts * .0011);
    for (const v of DOTS) {
      const [X, Y, Z] = P(v), near = Math.max(0, 1 - Math.abs(v[1] - scan) * 9), a = (.1 + .42 * (Z + 1) / 2 + near * .55) * e, s = 1 + near * 1.6 + (Z > 0 ? .5 : 0);
      x.fillStyle = near > .1 ? `rgba(167,243,252,${a})` : `rgba(129,170,248,${a})`; x.fillRect(X - s / 2, Y - s / 2, s, s);
    }
    // nodes + links
    const PN = lastPN = N.map(q => P(q.v));
    hov = -1; let bd = 26;
    if (m.in && !m.down) PN.forEach((p, i) => { const d = Math.hypot(p[0] - m.x, p[1] - m.y); if (d < bd && p[2] > -.25) { bd = d; hov = i; } });
    if (hov < 0 && pin < 0) { featT += dt; if (featT > 2600) { featT = 0; feat = (feat + 1) % N.length; } }
    const focus = hov >= 0 ? hov : pin >= 0 ? pin : feat;
    box.classList.toggle('over', hov >= 0);
    showCard(focus);
    E.forEach(([a, b], k) => {
      const A = PN[a], B = PN[b], z = (A[2] + B[2]) / 2, hl = a === focus || b === focus, col = CC[N[hl ? focus : a].c][1];
      const lg = x.createLinearGradient(A[0], A[1], B[0], B[1]); lg.addColorStop(0, hexA(CC[N[a].c][1], hl ? .95 : .1 + .25 * (z + 1) / 2)); lg.addColorStop(1, hexA(CC[N[b].c][1], hl ? .95 : .1 + .25 * (z + 1) / 2));
      x.strokeStyle = lg; x.lineWidth = hl ? 1.8 : 1; x.beginPath(); x.moveTo(A[0], A[1]); x.lineTo(B[0], B[1]); x.stroke();
      if (z > -.3 && !reduce) { const u = ((ts * .0006) + k * .17) % 1; x.fillStyle = hl ? '#fff' : hexA('#e0f2fe', .7); x.beginPath(); x.arc(A[0] + (B[0] - A[0]) * u, A[1] + (B[1] - A[1]) * u, hl ? 2 : 1.3, 0, 6.283); x.fill(); }
    });
    PN.map((p, i) => [p, i]).sort((a, b) => a[0][2] - b[0][2]).forEach(([p, i]) => {
      const f = (p[2] + 1) / 2, hl = i === focus, col = CC[N[i].c][1];
      x.globalAlpha = e * (.3 + .7 * f);
      if (hl) { const k = (ts * .0012) % 1; x.strokeStyle = hexA(col, .7 * (1 - k)); x.lineWidth = 1.5; x.beginPath(); x.arc(p[0], p[1], 6 + k * 16, 0, 6.283); x.stroke(); }
      x.shadowColor = col; x.shadowBlur = hl ? 24 : 10 * f; x.fillStyle = hl ? '#fff' : col;
      x.beginPath(); x.arc(p[0], p[1], hl ? 5.5 : 2.6 + f * 1.8, 0, 6.283); x.fill(); x.shadowBlur = 0;
      if (f > .62 || hl) {
        x.font = `${hl ? 800 : 600} ${hl ? 14 : 11}px Inter, system-ui, sans-serif`; x.textAlign = 'center';
        x.fillStyle = hl ? '#fff' : `rgba(207,216,238,${Math.min(1, (f - .55) * 2.5)})`; x.fillText(N[i].n, p[0], p[1] - (hl ? 14 : 9));
      }
    });
    x.globalAlpha = 1;
  }

  const pt = e => { const r = cv.getBoundingClientRect(); m.x = e.clientX - r.left; m.y = e.clientY - r.top; };
  box.addEventListener('pointermove', e => {
    pt(e); if (e.pointerType === 'mouse') m.in = true;
    if (m.down) { const d = e.clientX - m.px; m.px = e.clientX; vy = d * .0016; m.moved += Math.abs(d); }
  });
  box.addEventListener('pointerdown', e => { pt(e); m.down = true; m.px = e.clientX; m.moved = 0; box.setPointerCapture(e.pointerId); });
  const up = () => {
    if (!m.down) return; m.down = false;
    if (m.moved < 5) { // a tap pins the nearest tool, or clears the pin
      let best = -1, bd = 30;
      lastPN.forEach((p, i) => { const d = Math.hypot(p[0] - m.x, p[1] - m.y); if (d < bd && p[2] > -.25) { bd = d; best = i; } });
      pin = best < 0 || pin === best ? -1 : best; featT = 0;
    }
  };
  box.addEventListener('pointerup', up); box.addEventListener('pointercancel', up);
  box.addEventListener('pointerleave', () => { m.in = false; if (!m.down) m.x = m.y = -1e4; });

  size();
  new IntersectionObserver(e => { visible = e[0].isIntersecting; }).observe(box);
  let rz; addEventListener('resize', () => { clearTimeout(rz); rz = setTimeout(size, 150); });
  requestAnimationFrame(frame);
})();

/* ------------------------------------------------------------------ IMPACT: PARTICLE MORPH */
(function particleMorph() {
  const stage = $('#pmStage'), cv = $('#pmCanvas'), x = cv.getContext('2d');
  const info = $('#pmInfo'), nav = $('#pmNav'), glow = $('#pmGlow');
  const DUR = 4200, CO = { walmart: 'Walmart', digi: 'Digi Yoda', proj: 'Projects' };
  const ORDER = IMPACT.slice().sort((a, b) => b.v - a.v);
  const hex = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
  const mix = (a, b, t) => a.map((v, i) => Math.round(v + (b[i] - v) * t));

  let W = 0, H = 0, dpr = 1, P = [], cur = null, list = ORDER.slice(), elapsed = 0, playing = true;
  let hover = false, visible = false, started = false, last = 0;
  const mouse = { x: -9999, y: -9999 };

  /* nav strip */
  ORDER.forEach(m => {
    const b = document.createElement('button');
    b.className = 'pm-item'; b.style.setProperty('--pc', COLORS[m.co][0]);
    b.innerHTML = `<b>${m.v}%</b><span>${m.t}</span><i></i>`;
    b.addEventListener('click', () => { go(m); });
    nav.appendChild(b); m.nav = b;
  });

  /* particles */
  function size() {
    dpr = Math.min(devicePixelRatio || 1, 2);
    W = stage.clientWidth; H = stage.clientHeight;
    cv.width = W * dpr; cv.height = H * dpr; x.setTransform(dpr, 0, 0, dpr, 0, 0);
    const N = W > 900 ? 3400 : W > 600 ? 2400 : 1500;
    while (P.length < N) P.push({ x: Math.random() * W, y: Math.random() * H, vx: 0, vy: 0, tx: W / 2, ty: H / 2, ph: Math.random() * 6.28, s: Math.random(), col: '#fff' });
    P.length = N;
  }

  function targets(m, burst) {
    if (!W || !H) return;
    const off = document.createElement('canvas'); off.width = W; off.height = H;
    const o = off.getContext("2d"), fs = Math.min(H * .5, W * (W < 600 ? .4 : .3));
    o.fillStyle = '#fff'; o.textAlign = 'center'; o.textBaseline = 'middle';
    o.font = `800 ${fs}px Inter, system-ui, -apple-system, Segoe UI, Roboto, sans-serif`;
    o.fillText(m.v + '%', W / 2, H * .38);
    const d = o.getImageData(0, 0, W, H).data, pts = [], step = W > 600 ? 3 : 2;
    for (let yy = 0; yy < H; yy += step) for (let xx = 0; xx < W; xx += step) if (d[(yy * W + xx) * 4 + 3] > 140) pts.push(xx, yy);
    const n = pts.length / 2, c1 = hex(COLORS[m.co][0]), c2 = hex(COLORS[m.co][1]);
    // shuffle point order so particles travel to random spots (looks better than a scan-line sweep)
    const order = [...Array(n).keys()]; for (let i = n - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [order[i], order[j]] = [order[j], order[i]]; }
    P.forEach((p, i) => {
      const k = order[i % n] * 2;
      p.tx = pts[k] + (Math.random() - .5) * 1.5; p.ty = pts[k + 1] + (Math.random() - .5) * 1.5;
      const c = p.s < .08 ? [255, 255, 255] : mix(c1, c2, Math.min(1, Math.max(0, (p.tx - W * .2) / (W * .6))));
      p.col = `rgb(${c})`;
      if (reduce) { p.x = p.tx; p.y = p.ty; p.vx = p.vy = 0; }
      else if (burst) {
        const dx = p.x - W / 2, dy = p.y - H * .38, l = Math.hypot(dx, dy) || 1, f = 5 + Math.random() * 11;
        p.vx += dx / l * f + (Math.random() - .5) * 4; p.vy += dy / l * f + (Math.random() - .5) * 4;
      }
    });
  }

  /* selection */
  function go(m, burst = true) {
    if (!list.includes(m)) return;
    cur = m; elapsed = 0;
    targets(m, burst && started);
    ORDER.forEach(o => { o.nav.classList.toggle('on', o === m); $('i', o.nav).style.width = '0'; });
    $('#pmCount').textContent = String(list.indexOf(m) + 1).padStart(2, '0') + ' / ' + String(list.length).padStart(2, '0');
    glow.style.setProperty('--gc', COLORS[m.co][0]); glow.classList.remove('pulse'); void glow.offsetWidth; glow.classList.add('pulse');
    info.classList.add('out');
    setTimeout(() => {
      $('#pmTag').textContent = m.tag; $('#pmTag').style.setProperty('--pc', COLORS[m.co][0]);
      $('#pmTitle').textContent = `${m.v}% ${m.t.charAt(0).toLowerCase() + m.t.slice(1)}`;
      $('#pmText').textContent = m.d;
      info.classList.remove('out');
    }, started ? 280 : 0);
  }
  const step = dir => { const i = list.indexOf(cur); go(list[(i + dir + list.length) % list.length]); };

  /* controls */
  $('#pmNext').addEventListener('click', () => step(1));
  $('#pmPrev').addEventListener('click', () => step(-1));
  const playBtn = $('#pmPlay'), ico = $('#pmPlayIco');
  playBtn.addEventListener('click', () => {
    playing = !playing;
    ico.innerHTML = playing ? '<path d="M9 6v12M15 6v12"/>' : '<path d="M8 5l11 7-11 7z"/>';
    playBtn.setAttribute('aria-label', playing ? 'Pause autoplay' : 'Play autoplay');
  });
  $('#impactChips').addEventListener('click', e => {
    const b = e.target.closest('.chip'); if (!b) return;
    $$('#impactChips .chip').forEach(c => c.classList.toggle('active', c === b));
    const f = b.dataset.f;
    list = ORDER.filter(m => f === 'all' || m.co === f);
    ORDER.forEach(m => m.nav.classList.toggle('off', !list.includes(m)));
    go(list[0]);
  });
  stage.addEventListener('pointermove', e => { const r = cv.getBoundingClientRect(); mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top; });
  stage.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') hover = true; });
  stage.addEventListener('pointerleave', () => { hover = false; mouse.x = mouse.y = -9999; });
  stage.addEventListener('click', () => step(1));
  stage.addEventListener('keydown', e => { if (e.key === 'ArrowRight') { e.preventDefault(); step(1); } if (e.key === 'ArrowLeft') { e.preventDefault(); step(-1); } });

  /* loop */
  function frame(ts) {
    requestAnimationFrame(frame);
    const dt = Math.min(64, ts - (last || ts)); last = ts;
    if (!visible || !cur) return;
    if (playing && !hover && !reduce) {
      elapsed += dt;
      $('i', cur.nav).style.width = Math.min(100, elapsed / DUR * 100) + '%';
      if (elapsed >= DUR) step(1);
    }
    // fade previous frame (keeps soft motion trails, transparent canvas so the glow shows through)
    x.globalCompositeOperation = 'destination-out';
    x.fillStyle = reduce ? 'rgba(0,0,0,1)' : 'rgba(0,0,0,.34)'; x.fillRect(0, 0, W, H);
    x.globalCompositeOperation = 'source-over';
    const R = W > 600 ? 95 : 70, R2 = R * R, t = ts * .002;
    const steps = reduce ? 0 : Math.max(1, Math.min(4, Math.round(dt / 16.7))); // same speed on 60 Hz and 120 Hz screens
    for (let i = 0; i < P.length; i++) {
      const p = P[i];
      for (let s = 0; s < steps; s++) {
        let ax = (p.tx + Math.sin(t + p.ph) * .7 - p.x) * .05, ay = (p.ty + Math.cos(t + p.ph) * .7 - p.y) * .05;
        const dx = p.x - mouse.x, dy = p.y - mouse.y, dd = dx * dx + dy * dy;
        if (dd < R2) { const l = Math.sqrt(dd) || 1, f = (1 - dd / R2) * 4.2; ax += dx / l * f; ay += dy / l * f; }
        p.vx = (p.vx + ax) * .84; p.vy = (p.vy + ay) * .84; p.x += p.vx; p.y += p.vy;
      }
      x.fillStyle = p.col; x.globalAlpha = .55 + p.s * .45;
      const sz = p.s > .92 ? 2.4 : 1.9;
      x.fillRect(p.x, p.y, sz, sz);
    }
    x.globalAlpha = 1;
  }

  size();
  new IntersectionObserver(e => { visible = e[0].isIntersecting; }).observe(stage);
  let rz; addEventListener('resize', () => { clearTimeout(rz); rz = setTimeout(() => { const w = stage.clientWidth; if (w !== W) { size(); cur && targets(cur, false); } }, 150); });
  go(list[0], false);
  // entrance: particles start scattered across the stage, then assemble when the section is first seen
  P.forEach(p => { p.x = Math.random() * W; p.y = Math.random() * H; });
  $('#pm').addEventListener('seen', () => { started = true; });
  requestAnimationFrame(frame);
})();

/* ------------------------------------------------------------------ PIPELINE: ISOMETRIC DATA FACTORY */
(function dataFactory() {
  const stage = $('#fxStage'), cv = $('#fxCanvas'), x = cv.getContext('2d');
  const PAL = { azure: ['#22d3ee', '#818cf8', '#c084fc'], aws: ['#fbbf24', '#fb923c', '#f472b6'] };
  const GRID = [[0, 0], [2.1, 0], [4.2, 0], [4.2, -2.1], [6.3, -2.1], [6.3, -4.2]]; // iso cells: a zig-zag "W"
  const DUR = 5200;
  const hex = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
  let pal = PAL.azure.map(hex), palT = pal.map(c => c.slice());
  const at = t => { const n = pal.length - 1, i = Math.min(n - 1, Math.floor(t * n)), f = t * n - i; return pal[i].map((v, k) => Math.round(v + (pal[i + 1][k] - v) * f)); };
  const rgba = (c, a) => `rgba(${c[0]},${c[1]},${c[2]},${a})`;

  let W, H, tw, th, bh, ox, oy, cloud = 'azure', sel = 0, hov = -1, elapsed = 0, playing = true, inside = false, visible = false, last = 0;
  const mouse = { x: -999, y: -999 };
  const B = GRID.map(() => ({ x: 0, y: 0, lift: 0, build: 0, flash: 0, delay: 0 }));
  const cubes = Array.from({ length: 9 }, (_, i) => ({ t: i / 9 * 5 }));
  const dust = Array.from({ length: 50 }, () => ({ x: Math.random(), y: Math.random(), s: .2 + Math.random() * .6, r: .6 + Math.random() * 1.4 }));
  const iso = (i, j) => [(i - j) * tw / 2, (i + j) * th / 2];

  function size() {
    const d = Math.min(devicePixelRatio || 1, 2);
    W = stage.clientWidth; H = stage.clientHeight;
    cv.width = W * d; cv.height = H * d; x.setTransform(d, 0, 0, d, 0, 0);
    tw = Math.min(138, W / (W < 600 ? 7 : 6.2)); th = tw / 2; bh = tw * .44;
    const pts = GRID.map(([i, j]) => iso(i, j)), xs = pts.map(p => p[0]), ys = pts.map(p => p[1]);
    ox = W / 2 - (Math.min(...xs) + Math.max(...xs)) / 2;
    oy = H * .56 - (Math.min(...ys) + Math.max(...ys)) / 2;
    pts.forEach((p, k) => { B[k].x = ox + p[0]; B[k].y = oy + p[1]; });
  }

  /* ---------- drawing helpers ---------- */
  function poly(pts) { x.beginPath(); pts.forEach((p, i) => i ? x.lineTo(p[0], p[1]) : x.moveTo(p[0], p[1])); x.closePath(); }
  function ground() {
    const c = [[-1.3, 1.3], [7.6, 1.3], [7.6, -5.5], [-1.3, -5.5]].map(([i, j]) => { const p = iso(i, j); return [ox + p[0], oy + p[1]]; });
    poly(c); x.fillStyle = '#0a1222'; x.fill(); x.strokeStyle = '#16233d'; x.lineWidth = 1; x.stroke();
    x.save(); poly(c); x.clip(); x.strokeStyle = '#ffffff08';
    for (let k = -1.3; k <= 7.6; k += .8) { const a = iso(k, 1.3), b = iso(k, -5.5); x.beginPath(); x.moveTo(ox + a[0], oy + a[1]); x.lineTo(ox + b[0], oy + b[1]); x.stroke(); }
    for (let k = -5.5; k <= 1.3; k += .8) { const a = iso(-1.3, k), b = iso(7.6, k); x.beginPath(); x.moveTo(ox + a[0], oy + a[1]); x.lineTo(ox + b[0], oy + b[1]); x.stroke(); }
    x.restore();
    // slab thickness
    const t = 10; x.fillStyle = '#070d1a';
    poly([c[1], c[2], [c[2][0], c[2][1] + t], [c[1][0], c[1][1] + t]]); x.fill();
    poly([c[0], c[1], [c[1][0], c[1][1] + t], [c[0][0], c[0][1] + t]]); x.fillStyle = '#081020'; x.fill();
  }
  const railY = b => b.y - bh * .38;
  function rails(ts) {
    for (let i = 0; i < B.length - 1; i++) {
      const a = B[i], b = B[i + 1], c = at((i + .5) / (B.length - 1));
      x.lineCap = 'round'; x.strokeStyle = '#1a2742'; x.lineWidth = tw * .11;
      x.beginPath(); x.moveTo(a.x, railY(a)); x.lineTo(b.x, railY(b)); x.stroke();
      x.strokeStyle = rgba(c, .55); x.lineWidth = 1.5; x.setLineDash([6, 10]); x.lineDashOffset = -ts / 28;
      x.beginPath(); x.moveTo(a.x, railY(a) - 2); x.lineTo(b.x, railY(b) - 2); x.stroke(); x.setLineDash([]);
      // support pillars
      x.strokeStyle = '#15213a'; x.lineWidth = 2;
      const mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2;
      x.beginPath(); x.moveTo(mx, my); x.lineTo(mx, (railY(a) + railY(b)) / 2); x.stroke();
    }
  }
  function block(b, i, ts) {
    const c = at(i / (B.length - 1)), on = i === sel, hv = i === hov;
    const h = bh * b.build + b.lift, top = b.y - h, a = b.build;
    if (a <= .01) return;
    // glow pool on the ground
    const g = x.createRadialGradient(b.x, b.y, 0, b.x, b.y, tw * .9);
    g.addColorStop(0, rgba(c, (on ? .32 : .12) * a)); g.addColorStop(1, rgba(c, 0));
    x.fillStyle = g; x.beginPath(); x.ellipse(b.x, b.y, tw * .9, th * .9, 0, 0, 7); x.fill();
    // faces
    const L = [[b.x - tw / 2, b.y], [b.x, b.y + th / 2], [b.x, top + th / 2], [b.x - tw / 2, top]];
    const R = [[b.x + tw / 2, b.y], [b.x, b.y + th / 2], [b.x, top + th / 2], [b.x + tw / 2, top]];
    const T = [[b.x, top - th / 2], [b.x + tw / 2, top], [b.x, top + th / 2], [b.x - tw / 2, top]];
    x.globalAlpha = a;
    poly(L); x.fillStyle = '#0e1830'; x.fill(); x.fillStyle = rgba(c, on ? .22 : .1); x.fill();
    poly(R); x.fillStyle = '#0a1226'; x.fill(); x.fillStyle = rgba(c, on ? .14 : .06); x.fill();
    // window lights on the side faces
    const rows = 2, cols = 3;
    for (let r = 0; r < rows; r++) for (let k = 0; k < cols; k++) {
      const u = (k + .7) / (cols + .4), v = (r + .8) / (rows + 1.2);
      const fl = .25 + .55 * Math.abs(Math.sin(ts / 700 + i * 3 + r * 2 + k));
      x.fillStyle = rgba(c, fl * (on || hv ? 1 : .6));
      const lx = b.x - tw / 2 + u * tw / 2, ly = top + u * th / 2 + v * h;
      x.fillRect(lx - 2, ly - 1, 4, 3);
      const rx = b.x + tw / 2 - u * tw / 2, ry = top + u * th / 2 + v * h;
      x.fillRect(rx - 2, ry - 1, 4, 3);
    }
    // top face
    poly(T); x.fillStyle = '#122039'; x.fill();
    x.fillStyle = rgba(c, .18 + (on ? .25 : 0) + b.flash * .35); x.fill();
    x.shadowColor = rgba(c, 1); x.shadowBlur = on ? 26 : hv ? 16 : 6;
    x.strokeStyle = rgba(c, on || hv ? 1 : .55); x.lineWidth = on ? 2 : 1.3; x.stroke(); x.shadowBlur = 0;
    // edges
    x.strokeStyle = rgba(c, .25); x.lineWidth = 1;
    x.beginPath(); x.moveTo(b.x, top + th / 2); x.lineTo(b.x, b.y + th / 2); x.stroke();
    // pulsing core
    const k = .42 + .06 * Math.sin(ts / 400 + i) + b.flash * .12;
    poly(T.map(([px, py]) => [b.x + (px - b.x) * k, top + (py - top) * k]));
    x.fillStyle = rgba(c, .45 + b.flash * .5); x.shadowColor = rgba(c, 1); x.shadowBlur = 14; x.fill(); x.shadowBlur = 0;
    x.globalAlpha = 1;
    // light beam on the selected station
    if (on) {
      const bm = x.createLinearGradient(0, top - th / 2 - 170, 0, top);
      bm.addColorStop(0, rgba(c, 0)); bm.addColorStop(1, rgba(c, .28 + .08 * Math.sin(ts / 300)));
      x.fillStyle = bm; x.beginPath();
      x.moveTo(b.x - tw * .2, top); x.lineTo(b.x - tw * .3, top - 170); x.lineTo(b.x + tw * .3, top - 170); x.lineTo(b.x + tw * .2, top); x.fill();
    }
    // label
    const s = CLOUD[cloud][i];
    x.textAlign = 'center'; x.globalAlpha = a;
    x.fillStyle = on ? '#ffffff' : hv ? '#e8eefc' : '#b8c4de';
    const narrow = W < 600, ly = top - th / 2 - (narrow ? 8 : 22);
    x.font = `700 ${narrow ? 10.5 : Math.min(15, tw * .11)}px Inter, system-ui, sans-serif`;
    const lx = Math.max(x.measureText(s.n).width / 2 + 4, Math.min(W - x.measureText(s.n).width / 2 - 4, b.x)); // keep labels inside the frame
    x.fillText(s.n, lx, ly);
    if (!narrow) {
      x.fillStyle = on ? rgba(c, 1) : '#6b7da3';
      x.font = `500 ${Math.min(12, tw * .085)}px Inter, system-ui, sans-serif`;
      x.fillText(s.s, Math.max(x.measureText(s.s).width / 2 + 4, Math.min(W - x.measureText(s.s).width / 2 - 4, b.x)), top - th / 2 - 8);
    }
    x.globalAlpha = 1;
  }
  function cube(px, py, s, c) {
    const T = [[px, py - s / 2], [px + s, py], [px, py + s / 2], [px - s, py]];
    x.fillStyle = rgba(c, .55); poly([[px - s, py], [px, py + s / 2], [px, py + s / 2 + s], [px - s, py + s]]); x.fill();
    x.fillStyle = rgba(c, .35); poly([[px + s, py], [px, py + s / 2], [px, py + s / 2 + s], [px + s, py + s]]); x.fill();
    x.shadowColor = rgba(c, 1); x.shadowBlur = 12; x.fillStyle = rgba(c, 1); poly(T); x.fill(); x.shadowBlur = 0;
  }

  /* ---------- UI ---------- */
  function show(i) {
    sel = (i + B.length) % B.length; elapsed = 0;
    const s = CLOUD[cloud][sel], c = PAL[cloud][Math.round(sel / (B.length - 1) * 2)];
    $('#fxCount').textContent = String(sel + 1).padStart(2, '0') + ' / ' + String(B.length).padStart(2, '0');
    const info = $('#fxInfo'); info.classList.add('out');
    setTimeout(() => {
      $('#fxTag').textContent = `Stage ${sel + 1} · ${s.n}`; $('#fxTag').style.setProperty('--pc', c);
      $('#fxTitle').textContent = s.h; $('#fxText').textContent = s.p;
      $('#fxTags').innerHTML = s.t.map(t => `<span style="--pc:${c}">${t}</span>`).join('');
      info.style.setProperty('--pc', c); info.classList.remove('out');
    }, 200);
  }
  function setCloud(c) {
    if (c === cloud) return;
    cloud = c; palT = PAL[c].map(hex);
    B.forEach((b, i) => { b.build = 0; b.delay = i * 110; });
    cubes.forEach((q, i) => q.t = i / cubes.length * 5);
    show(0);
  }
  $('#cloudChips').addEventListener('click', e => {
    const b = e.target.closest('.chip'); if (!b) return;
    $$('#cloudChips .chip').forEach(k => k.classList.toggle('active', k === b)); setCloud(b.dataset.c);
  });
  $('#fxNext').addEventListener('click', () => show(sel + 1));
  $('#fxPrev').addEventListener('click', () => show(sel - 1));
  const pb = $('#fxPlay');
  pb.addEventListener('click', () => {
    playing = !playing;
    $('#fxPlayIco').innerHTML = playing ? '<path d="M9 6v12M15 6v12"/>' : '<path d="M8 5l11 7-11 7z"/>';
    pb.setAttribute('aria-label', playing ? 'Pause tour' : 'Play tour');
  });
  function hit(mx, my) {
    let best = -1;
    B.forEach((b, i) => {
      const h = bh * b.build + b.lift, top = b.y - h, dx = Math.abs(mx - b.x);
      if (dx > tw / 2) return;
      const k = 1 - dx / (tw / 2);
      if (my > top - th / 2 * k && my < b.y + th / 2 * k) best = i; // later blocks are drawn on top
    });
    return best;
  }
  stage.addEventListener('pointermove', e => { const r = cv.getBoundingClientRect(); mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top; });
  stage.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') inside = true; });
  stage.addEventListener('pointerleave', () => { inside = false; mouse.x = mouse.y = -999; });
  stage.addEventListener('click', e => { const r = cv.getBoundingClientRect(), i = hit(e.clientX - r.left, e.clientY - r.top); if (i >= 0) show(i); });
  stage.addEventListener('keydown', e => { if (e.key === 'ArrowRight') { e.preventDefault(); show(sel + 1); } if (e.key === 'ArrowLeft') { e.preventDefault(); show(sel - 1); } });

  /* ---------- loop ---------- */
  function frame(ts) {
    requestAnimationFrame(frame);
    const dt = Math.min(64, ts - (last || ts)); last = ts;
    if (!visible) return;
    const k = dt / 16.7;
    pal = pal.map((c, i) => c.map((v, j) => v + (palT[i][j] - v) * Math.min(1, .07 * k)));
    hov = hit(mouse.x, mouse.y); stage.style.cursor = hov >= 0 ? 'pointer' : 'default';
    if (playing && !inside && !reduce) { elapsed += dt; if (elapsed >= DUR) show(sel + 1); }
    $('#fxProg').style.width = (playing && !reduce ? Math.min(100, elapsed / DUR * 100) : 0) + '%';
    B.forEach((b, i) => {
      if (b.delay > 0) b.delay -= dt; else b.build += (1 - b.build) * Math.min(1, (reduce ? 1 : .09) * k);
      const tl = i === sel ? tw * .14 : i === hov ? tw * .08 : 0;
      b.lift += (tl - b.lift) * Math.min(1, .15 * k); b.flash *= Math.pow(.92, k);
    });

    x.clearRect(0, 0, W, H);
    ground();
    // drifting dust
    dust.forEach(p => { if (!reduce) { p.y -= .0006 * p.s * k; if (p.y < 0) { p.y = 1; p.x = Math.random(); } } x.fillStyle = rgba(at(p.x), .25 * p.s); x.fillRect(p.x * W, p.y * H, p.r, p.r); });
    rails(ts);
    // draw back-to-front by screen depth
    B.map((b, i) => i).sort((a, b) => B[a].y - B[b].y).forEach(i => block(B[i], i, ts));
    // data cubes ride the conveyors and dip into each station
    cubes.forEach(q => {
      if (!reduce) q.t = (q.t + .0042 * k) % (B.length - 1);
      const i = Math.floor(q.t), u = q.t - i, a = B[i], b = B[i + 1];
      if (u > .9) b.flash = Math.max(b.flash, (u - .9) * 10);
      const s = tw * .07 * Math.min(1, Math.min(u, 1 - u) * 6);
      if (s < .5 || a.build < .9 || b.build < .9) return;
      const px = a.x + (b.x - a.x) * u, py = railY(a) + (railY(b) - railY(a)) * u - s - 3;
      cube(px, py, s, at((i + u) / (B.length - 1)));
    });
  }

  size(); show(0);
  B.forEach((b, i) => { b.build = 0; b.delay = 300 + i * 140; });
  new IntersectionObserver(e => { visible = e[0].isIntersecting; }).observe(stage);
  let rz; addEventListener('resize', () => { clearTimeout(rz); rz = setTimeout(size, 150); });
  requestAnimationFrame(frame);
})();

/* ------------------------------------------------------------------ TIMELINE */
(function timeline() {
  const vt = $('#vt'), fill = $('#vtFill');
  const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const d = new Date(), NOW = [d.getFullYear(), d.getMonth() + 1];
  const fmt = ([y, m]) => `${MON[m - 1]} ${y}`;
  const months = (a, b) => (b[0] * 12 + b[1]) - (a[0] * 12 + a[1]);
  const dur = n => { const y = Math.floor(n / 12), m = n % 12; return [y && `${y} yr${y > 1 ? 's' : ''}`, m && `${m} mo`].filter(Boolean).join(' '); };
  const MAX = Math.max(...TL.map(t => months(t.start, t.end || NOW)));

  const items = TL.map((t, i) => {
    const end = t.end || NOW, n = months(t.start, end), side = i % 2 ? 'right' : 'left';
    const it = document.createElement('div');
    it.className = `vt-item ${side}${t.end ? '' : ' live'}`; it.style.setProperty('--c', t.col);
    it.innerHTML = `
      <div class="vt-side"><span class="vt-yr">${t.start[0]}</span><span class="vt-to">${t.end ? '— ' + t.end[0] : '— Now'}</span></div>
      <div class="vt-node"><i></i></div>
      <article class="vt-card">
        <div class="vt-top"><span class="vt-type">${t.type}</span><span class="vt-date">${fmt(t.start)} – ${t.end ? fmt(t.end) : 'Present'}</span></div>
        <h3>${t.role}</h3>
        <p class="vt-org">${t.org}<span> · ${t.note}</span></p>
        ${t.kpis.length ? `<div class="vt-kpis">${t.kpis.map(([v, l]) => `<div><b data-count="${v}" data-suffix="%">0%</b><span>${l}</span></div>`).join('')}</div>` : ''}
        <div class="vt-stack">${t.stack.map(s => `<span>${s}</span>`).join('')}</div>
        <div class="vt-dur"><div class="vt-bar"><i style="--w:${n / MAX * 100}%"></i></div><span>${dur(n)}</span></div>
      </article>`;
    vt.appendChild(it); return it;
  });

  let ticking = false;
  function update() {
    ticking = false;
    const r = vt.getBoundingClientRect(), line = innerHeight * .62 - r.top;
    const p = Math.max(0, Math.min(1, line / r.height));
    fill.style.height = p * 100 + '%';
    items.forEach(it => {
      const node = $('.vt-node', it), y = it.offsetTop + node.offsetTop + node.offsetHeight / 2;
      if (line >= y && !it.classList.contains('in')) { it.classList.add('in'); $$('[data-count]', it).forEach(countUp); }
    });
  }
  const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } };
  if (reduce) { fill.style.height = '100%'; items.forEach(it => it.classList.add('in')); $$('[data-count]', vt).forEach(n => n.textContent = n.dataset.count + '%'); }
  else { addEventListener('scroll', onScroll, { passive: true }); addEventListener('resize', onScroll); update(); }
})();

/* ------------------------------------------------------------------ TOOLBOX: LIQUID GLASS BUBBLES */
(function glassBubbles() {
  const stage = $('#bbStage'), cv = $('#bbCanvas'), x = cv.getContext('2d');
  const info = $('#bbInfo'), legend = $('#bbLegend'), playBtn = $('#bbPlay'), ico = $('#bbPlayIco');
  const RN = ['Walmart', 'Digi Yoda', 'Projects'], RC = ['#22d3ee', '#34d399', '#fbbf24'];
  const CAT = {
    lang: ['Languages', '#22d3ee'], big: ['Big data', '#f472b6'], orch: ['Orchestration', '#fbbf24'],
    az: ['Azure', '#818cf8'], aws: ['AWS', '#fb923c'], db: ['Databases & BI', '#34d399'], ops: ['DevOps', '#94a3b8'],
  };
  const CK = Object.keys(CAT);
  // [symbol, name, category, Walmart, Digi Yoda, Projects]: from the resume; tools with no role are listed in core skills
  const B = [
    ['Py', 'Python', 'lang', 1, 1, 0], ['SQL', 'SQL', 'lang', 1, 1, 0], ['Pd', 'Pandas', 'lang', 1, 1, 0], ['Sc', 'Scala', 'lang', 0, 0, 0],
    ['Sp', 'PySpark', 'big', 1, 1, 1], ['Kf', 'Apache Kafka', 'big', 0, 0, 1],
    ['Af', 'Apache Airflow', 'orch', 0, 1, 1],
    ['ADF', 'Azure Data Factory', 'az', 1, 0, 0], ['Dbx', 'Azure Databricks', 'az', 1, 0, 1], ['Syn', 'Azure Synapse', 'az', 1, 0, 1],
    ['DL', 'ADLS / Blob Storage', 'az', 1, 0, 1], ['AM', 'Azure Monitor', 'az', 1, 0, 0],
    ['Gl', 'AWS Glue', 'aws', 0, 1, 0], ['EMR', 'Amazon EMR', 'aws', 0, 1, 0], ['λ', 'AWS Lambda', 'aws', 0, 1, 0],
    ['RS', 'Amazon Redshift', 'aws', 0, 1, 0], ['Ki', 'Kinesis', 'aws', 0, 1, 1], ['CW', 'CloudWatch', 'aws', 0, 1, 0], ['S3', 'Amazon S3', 'aws', 0, 0, 0],
    ['BI', 'Power BI', 'db', 1, 0, 1], ['Sf', 'Snowflake', 'db', 0, 0, 0], ['My', 'MySQL', 'db', 0, 0, 0], ['Mg', 'MongoDB', 'db', 0, 0, 0],
    ['Gt', 'Git', 'ops', 1, 1, 0], ['Jk', 'Jenkins', 'ops', 1, 1, 0], ['Dk', 'Docker', 'ops', 0, 1, 0], ['Tf', 'Terraform', 'ops', 0, 1, 0],
  ].map((t, i) => ({ s: t[0], n: t[1], c: t[2], r: t.slice(3), k: t[3] + t[4] + t[5], x: 0, y: 0, vx: 0, vy: 0, a: 1, g: 1, rad: 12, ph: i * 1.7, in: false }));
  const SEQ = ['all', 'r0', 'r1', 'r2'];
  const hexA = (h, a) => h + Math.round(Math.max(0, Math.min(1, a)) * 255).toString(16).padStart(2, '0');
  const FONT = 'Inter, system-ui, -apple-system, Segoe UI, Roboto, sans-serif';

  let W = 0, H = 0, dpr = 1, mode = 'all', playing = !reduce, hover = false, visible = false, started = false;
  let hov = null, sel = null, drag = null, down = null, elapsed = 0, last = 0, infoKey = '', ring = 0, lab = 1;
  const mouse = { x: -1e4, y: -1e4, vx: 0, vy: 0 }, waves = [], motes = [];

  const on = b => mode === 'all' || (mode[0] === 'r' ? !!b.r[+mode[1]] : b.c === mode.slice(2));
  const modeColor = () => mode === 'all' ? '#22d3ee' : mode[0] === 'r' ? RC[+mode[1]] : CAT[mode.slice(2)][1];
  const modeName = () => mode[0] === 'r' ? RN[+mode[1]] : mode[0] === 'c' ? CAT[mode.slice(2)][0] : '';
  const roles = b => RN.filter((_, j) => b.r[j]);

  /* screen-reader list + legend */
  $('#bbList').innerHTML = B.map(b => `<li>${b.n} (${CAT[b.c][0]}): ${b.k ? 'used at ' + roles(b).join(', ') : 'listed in core skills'}</li>`).join('');
  CK.forEach(k => {
    const btn = document.createElement('button');
    btn.style.setProperty('--cc', CAT[k][1]); btn.dataset.c = k;
    btn.innerHTML = `<i></i>${CAT[k][0]}<b>${B.filter(b => b.c === k).length}</b>`;
    btn.addEventListener('click', () => setMode(mode === 'c:' + k ? 'all' : 'c:' + k, true));
    legend.appendChild(btn);
  });

  /* modes */
  function stopPlay() {
    playing = false; ico.innerHTML = '<path d="M8 5l11 7-11 7z"/>'; playBtn.setAttribute('aria-label', 'Play autoplay');
  }
  function setMode(m, user) {
    if (user) stopPlay();
    if (m === mode) return;
    mode = m; elapsed = 0; sel = null;
    $$('#bbChips .chip').forEach(c => c.classList.toggle('active', c.dataset.m === m));
    $$('button', legend).forEach(b => b.classList.toggle('on', m === 'c:' + b.dataset.c));
    const n = B.filter(on).length;
    $('#bbCount').textContent = m === 'all' ? `${B.length} TOOLS` : `${String(n).padStart(2, '0')} / ${B.length}`;
    waves.push({ r: 0, c: modeColor(), x: W / 2, y: H / 2 });
    B.forEach(b => { if (on(b)) { b.vx += (Math.random() - .5) * 7; b.vy += (Math.random() - .5) * 7; } });
    refreshInfo(true);
  }
  function refreshInfo(force) {
    const b = drag || hov || sel, key = b ? 'b' + b.n : 'm' + mode;
    if (!force && key === infoKey) return;
    const first = !infoKey; infoKey = key;
    info.classList.add('out');
    clearTimeout(refreshInfo.t);
    refreshInfo.t = setTimeout(() => {
      const list = B.filter(on); let tg, col, ti, tx;
      if (b) { tg = CAT[b.c][0]; col = CAT[b.c][1]; ti = b.n; tx = b.k ? `Used at ${roles(b).join(' · ')}.` : 'Listed in my core skills.'; }
      else if (mode === 'all') { tg = 'Full toolbox'; col = '#22d3ee'; ti = `${B.length} tools across ${CK.length} categories`; tx = 'Bigger bubbles were used in more places. Hover, drag or click one to see where.'; }
      else if (mode[0] === 'r') { const j = +mode[1]; tg = RN[j]; col = RC[j]; ti = j === 2 ? `${list.length} tools across my projects` : `${list.length} tools used at ${RN[j]}`; tx = list.map(q => q.n).join(' · '); }
      else { const k = mode.slice(2); tg = 'Category'; col = CAT[k][1]; ti = `${CAT[k][0]}: ${list.length} tools`; tx = list.map(q => q.n).join(' · '); }
      const tag = $('#bbTag'); tag.textContent = tg; tag.style.setProperty('--pc', col);
      $('#bbTitle').textContent = ti; $('#bbText').textContent = tx;
      info.classList.remove('out');
    }, first ? 0 : 180);
  }

  /* layout + physics */
  function size() {
    dpr = Math.min(devicePixelRatio || 1, 2);
    W = stage.clientWidth; H = stage.clientHeight;
    cv.width = W * dpr; cv.height = H * dpr; x.setTransform(dpr, 0, 0, dpr, 0, 0);
    const sc = Math.max(.7, Math.min(1.1, W / 1000));
    B.forEach(b => b.rad = (15 + b.k * 6) * sc);
    while (motes.length < 46) motes.push({ x: Math.random(), y: Math.random(), s: .3 + Math.random(), v: .00002 + Math.random() * .00005, p: Math.random() * 6.28 });
  }
  function target(b) {
    const cx = W / 2, cy = H * .5;
    if (mode === 'all') {
      const an = CK.indexOf(b.c) / CK.length * 6.283 - 1.5708;
      return [cx + Math.cos(an) * W * (W < 600 ? .27 : .33), cy + Math.sin(an) * H * .3];
    }
    if (on(b)) return [cx, cy];
    const an = Math.atan2(b.y - cy, b.x - cx) || b.ph;
    return [cx + Math.cos(an) * W * .6, cy + Math.sin(an) * H * .6];
  }
  function physics() {
    const R = W > 600 ? 120 : 80, R2 = R * R;
    for (const b of B) {
      if (b === drag) continue;
      const [tx, ty] = target(b);
      b.vx += (tx - b.x) * .0016; b.vy += (ty - b.y) * .0016;
      if (b !== hov) {
        const dx = b.x - mouse.x, dy = b.y - mouse.y, dd = dx * dx + dy * dy;
        if (dd < R2) { // stir: only a moving cursor pushes, so you can still rest on a bubble
          const l = Math.sqrt(dd) || 1, sp = Math.hypot(mouse.vx, mouse.vy), f = (1 - dd / R2) * Math.min(1.3, sp * .05);
          b.vx += dx / l * f + mouse.vx * f * .04; b.vy += dy / l * f + mouse.vy * f * .04; }
      }
    }
    for (let i = 0; i < B.length; i++) for (let j = i + 1; j < B.length; j++) {
      const p = B[i], q = B[j], dx = q.x - p.x, dy = q.y - p.y, d = Math.hypot(dx, dy) || 1, mn = p.rad * p.g + q.rad * q.g + 3;
      if (d >= mn) continue;
      const o = mn - d, ux = dx / d, uy = dy / d;
      const wp = p === drag ? 0 : q === drag ? 1 : .5, wq = 1 - wp;
      p.x -= ux * o * wp; p.y -= uy * o * wp; q.x += ux * o * wq; q.y += uy * o * wq;
      p.vx -= ux * .2 * wp; p.vy -= uy * .2 * wp; q.vx += ux * .2 * wq; q.vy += uy * .2 * wq;
    }
    for (const b of B) {
      const r = b.rad * b.g, lit = b === hov || b === sel || b === drag;
      b.a += ((on(b) ? 1 : .16) - b.a) * .05;
      b.g += ((lit ? 1.22 : on(b) ? 1 : .85) - b.g) * .12;
      if (b === drag) continue;
      b.vx *= .9; b.vy *= .9; b.x += b.vx; b.y += b.vy;
      if (b.y < H - r) b.in = true;
      if (b.x < r) { b.x = r; b.vx = Math.abs(b.vx) * .5; }
      if (b.x > W - r) { b.x = W - r; b.vx = -Math.abs(b.vx) * .5; }
      if (b.y < r) { b.y = r; b.vy = Math.abs(b.vy) * .5; }
      if (b.in && b.y > H - r) { b.y = H - r; b.vy = -Math.abs(b.vy) * .5; }
    }
  }

  /* drawing */
  function pill(X, Y, w, h) { x.beginPath(); x.roundRect ? x.roundRect(X, Y, w, h, h / 2) : x.rect(X, Y, w, h); }
  function bubble(b, ts) {
    const col = CAT[b.c][1], r = b.rad * b.g * (1 + Math.sin(ts * .002 + b.ph) * .025);
    const sp = Math.hypot(b.vx, b.vy), st = 1 + Math.min(.16, sp * .018), an = Math.atan2(b.vy, b.vx);
    const lit = b === hov || b === sel || b === drag, hr = r * (lit ? 2.3 : 1.7);
    x.globalAlpha = b.a;
    let g = x.createRadialGradient(b.x, b.y, r * .6, b.x, b.y, hr);
    g.addColorStop(0, hexA(col, lit ? .38 : .2)); g.addColorStop(1, hexA(col, 0));
    x.fillStyle = g; x.beginPath(); x.arc(b.x, b.y, hr, 0, 6.283); x.fill();
    // jelly squash along the direction of travel
    x.save(); x.translate(b.x, b.y); x.rotate(an); x.scale(st, 1 / st); x.rotate(-an);
    g = x.createRadialGradient(-r * .35, -r * .4, r * .05, 0, 0, r);
    g.addColorStop(0, 'rgba(255,255,255,.8)'); g.addColorStop(.22, hexA(col, .85)); g.addColorStop(.72, hexA(col, .32)); g.addColorStop(1, hexA(col, .1));
    x.fillStyle = g; x.beginPath(); x.arc(0, 0, r, 0, 6.283); x.fill();
    x.strokeStyle = hexA(col, lit ? 1 : .7); x.lineWidth = lit ? 2 : 1.2; x.stroke();
    x.fillStyle = 'rgba(255,255,255,.14)'; x.beginPath(); x.ellipse(r * .1, r * .58, r * .48, r * .16, 0, 0, 6.283); x.fill();
    x.fillStyle = 'rgba(255,255,255,.6)'; x.beginPath(); x.ellipse(-r * .34, -r * .46, r * .3, r * .13, -.6, 0, 6.283); x.fill();
    x.restore();
    const big = r > 17;
    x.fillStyle = '#fff'; x.font = `800 ${Math.max(9, r * .5)}px ${FONT}`; x.textAlign = 'center'; x.textBaseline = 'middle';
    x.fillText(b.s, b.x, b.y - (big && b.k ? r * .1 : 0) + 1); x.textBaseline = 'alphabetic';
    if (big && b.k) {
      let n = 0;
      b.r.forEach((u, j) => { if (!u) return; x.fillStyle = RC[j]; x.beginPath(); x.arc(b.x + (n++ - (b.k - 1) / 2) * 7, b.y + r * .45, 2.2, 0, 6.283); x.fill(); });
    }
    if (lit) {
      const f = (ts * .0009) % 1;
      x.strokeStyle = hexA(col, .55 * (1 - f)); x.lineWidth = 1.5; x.beginPath(); x.arc(b.x, b.y, r + 4 + f * 16, 0, 6.283); x.stroke();
    }
    x.globalAlpha = 1;
  }
  function draw(ts, dt) {
    x.clearRect(0, 0, W, H);
    const cx = W / 2, cy = H * .5, mc = modeColor();
    if (mouse.x > -1e3) {
      const g = x.createRadialGradient(mouse.x, mouse.y, 0, mouse.x, mouse.y, 190);
      g.addColorStop(0, 'rgba(34,211,238,.08)'); g.addColorStop(1, 'rgba(34,211,238,0)');
      x.fillStyle = g; x.fillRect(0, 0, W, H);
    }
    // rising micro-bubbles
    x.lineWidth = 1;
    for (const m of motes) {
      if (!reduce) { m.y -= m.v * dt; if (m.y < -.02) { m.y = 1.02; m.x = Math.random(); } }
      x.strokeStyle = `rgba(148,196,255,${.1 + m.s * .12})`;
      x.beginPath(); x.arc(m.x * W + Math.sin(ts * .001 + m.p) * 6, m.y * H, m.s * 2.2, 0, 6.283); x.stroke();
    }
    // focus backdrop: big role/category word + rotating rings
    if (mode !== 'all') {
      let ext = 0; B.filter(on).forEach(b => ext = Math.max(ext, Math.hypot(b.x - cx, b.y - cy) + b.rad * b.g));
      ring += (ext + 24 - ring) * .08;
      x.font = `800 ${Math.min(120, W * .13)}px ${FONT}`; x.textAlign = 'center'; x.textBaseline = 'middle';
      x.fillStyle = hexA(mc, .06); x.fillText(modeName(), cx, cy); x.textBaseline = 'alphabetic';
      x.save(); x.translate(cx, cy); x.rotate(ts * .00025);
      x.setLineDash([2, 10]); x.strokeStyle = hexA(mc, .5); x.lineWidth = 1.2; x.beginPath(); x.arc(0, 0, ring, 0, 6.283); x.stroke();
      x.rotate(-ts * .0006); x.setLineDash([40, 18]); x.strokeStyle = hexA(mc, .14); x.beginPath(); x.arc(0, 0, ring + 12, 0, 6.283); x.stroke();
      x.restore(); x.setLineDash([]);
    }
    // ripple waves
    const maxR = Math.max(W, H) * .7;
    for (let i = waves.length - 1; i >= 0; i--) {
      const w = waves[i]; w.r += dt * .55;
      if (w.r > maxR) { waves.splice(i, 1); continue; }
      x.strokeStyle = hexA(w.c, .4 * (1 - w.r / maxR)); x.lineWidth = 2; x.beginPath(); x.arc(w.x, w.y, w.r, 0, 6.283); x.stroke();
    }
    // liquid filaments + category labels (overview only)
    lab += ((mode === 'all' ? 1 : 0) - lab) * .06;
    if (lab > .02) {
      x.lineWidth = 1;
      for (let i = 0; i < B.length; i++) for (let j = i + 1; j < B.length; j++) {
        const p = B[i], q = B[j]; if (p.c !== q.c) continue;
        const d = Math.hypot(p.x - q.x, p.y - q.y), lim = (p.rad + q.rad) * 2.2;
        if (d < lim) { x.strokeStyle = hexA(CAT[p.c][1], .22 * lab * (1 - d / lim)); x.beginPath(); x.moveTo(p.x, p.y); x.lineTo(q.x, q.y); x.stroke(); }
      }
      x.font = `700 10px ${FONT}`; x.textAlign = 'center';
      CK.forEach(k => {
        const g = B.filter(b => b.c === k); let mx = 0, top = 1e9;
        g.forEach(b => { mx += b.x; top = Math.min(top, b.y - b.rad * b.g); }); mx /= g.length;
        x.fillStyle = hexA(CAT[k][1], .75 * lab); x.fillText(CAT[k][0].toUpperCase(), Math.max(40, Math.min(W - 40, mx)), Math.max(14, top - 10));
      });
    }
    // bubbles: dimmed first, highlighted last
    const order = B.slice().sort((p, q) => p.a - q.a);
    [sel, hov, drag].forEach(b => { if (b) { order.splice(order.indexOf(b), 1); order.push(b); } });
    order.forEach(b => bubble(b, ts));
    // name tag for the focused bubble
    const f = drag || hov || sel;
    if (f) {
      x.font = `700 12px ${FONT}`;
      const r = f.rad * f.g, w = x.measureText(f.n).width + 22, X = Math.max(8, Math.min(W - w - 8, f.x - w / 2));
      let Y = f.y - r - 34; if (Y < 6) Y = f.y + r + 10;
      pill(X, Y, w, 24); x.fillStyle = 'rgba(7,12,24,.88)'; x.fill(); x.strokeStyle = hexA(CAT[f.c][1], .8); x.lineWidth = 1; x.stroke();
      x.fillStyle = '#fff'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(f.n, X + w / 2, Y + 12.5); x.textBaseline = 'alphabetic';
    }
  }

  /* loop */
  function pick() {
    let best = null, bd = 1e9;
    if (mouse.x < -1e3) return null;
    for (const b of B) { const d = Math.hypot(b.x - mouse.x, b.y - mouse.y); if (d < b.rad * b.g + 4 && d < bd && b.a > .5) { bd = d; best = b; } }
    return best;
  }
  function frame(ts) {
    requestAnimationFrame(frame);
    const dt = Math.min(64, ts - (last || ts)); last = ts;
    if (!visible) return;
    if (started) {
      if (playing && !hover && !drag && !sel) { elapsed += dt; if (elapsed > 4800) setMode(SEQ[(SEQ.indexOf(mode) + 1) % SEQ.length]); }
      const steps = Math.max(1, Math.min(4, Math.round(dt / 16.7)));
      for (let s = 0; s < steps; s++) physics();
    }
    mouse.vx *= .82; mouse.vy *= .82;
    hov = drag ? null : pick();
    stage.classList.toggle('drag', !!drag); stage.classList.toggle('over', !!hov);
    refreshInfo();
    draw(ts, dt);
  }

  /* input */
  const pt = e => {
    const r = cv.getBoundingClientRect(), nx = e.clientX - r.left, ny = e.clientY - r.top;
    if (mouse.x > -1e3) { mouse.vx = mouse.vx * .5 + (nx - mouse.x) * .5; mouse.vy = mouse.vy * .5 + (ny - mouse.y) * .5; }
    mouse.x = nx; mouse.y = ny;
  };
  stage.addEventListener('pointermove', e => {
    pt(e);
    if (!drag) return;
    drag.vx = mouse.x - drag.x; drag.vy = mouse.y - drag.y; drag.x = mouse.x; drag.y = mouse.y;
    if (Math.hypot(mouse.x - down.x, mouse.y - down.y) > 6) down.moved = true;
  });
  stage.addEventListener('pointerdown', e => {
    pt(e); const b = pick();
    down = { x: mouse.x, y: mouse.y, moved: false, b };
    if (b) { drag = b; stage.setPointerCapture(e.pointerId); }
  });
  const up = () => {
    if (!down) return;
    if (!down.moved) {
      sel = down.b && down.b !== sel ? down.b : null;
      if (down.b) { stopPlay(); waves.push({ r: 0, c: CAT[down.b.c][1], x: down.b.x, y: down.b.y }); }
    }
    if (drag) { const l = Math.hypot(drag.vx, drag.vy), m = Math.min(1, 28 / (l || 1)); drag.vx *= m; drag.vy *= m; }
    drag = null; down = null;
  };
  stage.addEventListener('pointerup', up);
  stage.addEventListener('pointercancel', up);
  stage.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') hover = true; });
  stage.addEventListener('pointerleave', () => { hover = false; if (!drag) mouse.x = mouse.y = -1e4; });
  stage.addEventListener('keydown', e => {
    const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0; if (!d) return;
    e.preventDefault(); const i = Math.max(0, SEQ.indexOf(mode)); setMode(SEQ[(i + d + SEQ.length) % SEQ.length], true);
  });
  $('#bbChips').addEventListener('click', e => { const c = e.target.closest('.chip'); if (c) setMode(c.dataset.m, true); });
  playBtn.addEventListener('click', () => {
    playing = !playing;
    ico.innerHTML = playing ? '<path d="M9 6v12M15 6v12"/>' : '<path d="M8 5l11 7-11 7z"/>';
    playBtn.setAttribute('aria-label', playing ? 'Pause autoplay' : 'Play autoplay');
    if (playing) { sel = null; elapsed = 0; if (!SEQ.includes(mode)) setMode('all'); }
  });

  /* init: bubbles wait below the stage, then float up when the section is first seen */
  size();
  B.forEach(b => {
    if (reduce) { const [tx, ty] = target(b); b.x = tx + (Math.random() - .5) * 40; b.y = ty + (Math.random() - .5) * 40; b.in = true; }
    else { b.x = W * (.12 + .76 * Math.random()); b.y = H + b.rad + Math.random() * H * .5; }
  });
  if (reduce) started = true;
  $('#bb').addEventListener('seen', () => {
    if (started) return; started = true;
    B.forEach(b => { b.vy = -(5 + Math.random() * 7); });
  });
  if (!playing) stopPlay();
  refreshInfo(true);
  new IntersectionObserver(e => { visible = e[0].isIntersecting; }).observe(stage);
  let rz; addEventListener('resize', () => { clearTimeout(rz); rz = setTimeout(() => { if (stage.clientWidth !== W || stage.clientHeight !== H) size(); }, 150); });
  requestAnimationFrame(frame);
})();

/* ------------------------------------------------------------------ PROJECTS: MISSION CONTROL */
CanvasRenderingContext2D.prototype.roundRect || (CanvasRenderingContext2D.prototype.roundRect = function (a, b, w, h) { this.rect(a, b, w, h); });
(function missionControl() {
  const stage = $('#mcStage'), cv = $('#mcCanvas'), x = cv.getContext('2d'), info = $('#mcInfo');
  const FONT = 'Inter, system-ui, -apple-system, Segoe UI, Roboto, sans-serif';
  const hexA = (h, a) => h + Math.round(Math.max(0, Math.min(1, a)) * 255).toString(16).padStart(2, '0');
  const GOOD = '#34d399', BAD = '#f87171', IDLE = '#2a3d63';
  const PROJ = [
    { c: '#22d3ee', tag: 'Batch platform', t: 'Enterprise Sales Data Platform', tags: ['Azure', 'Databricks', 'Airflow', 'Synapse'],
      d: 'Multi-source datasets unified in Azure Data Lake and Synapse, with orchestrated PySpark transformations, SLA monitoring, quality checks and failure alerts.',
      m: 50, ml: 'less manual effort', hint: 'HOVER A STAGE · CLICK TO INJECT A FAILURE' },
    { c: '#f472b6', tag: 'Real-time', t: 'Real-Time Streaming Analytics', tags: ['Kafka', 'Spark Streaming', 'Kinesis', 'Power BI'],
      d: 'Kafka and Spark Structured Streaming deliver low-latency metrics through Kinesis to Power BI, with checkpointing, fault tolerance and exactly-once processing.',
      mt: 'Exactly-once', ml: 'processing guarantee', hint: 'CLICK TO CRASH SPARK · WATCH IT RECOVER' },
    { c: '#34d399', tag: 'Optimization', t: 'Cloud Cost & Performance Tuning', tags: ['Synapse', 'Serverless', 'Caching', 'Partitioning'],
      d: 'Partition pruning, caching and serverless compute patterns improved resource use and trimmed query time while lowering cloud spend.',
      m: 40, ml: 'faster query execution', hint: 'CLICK TO RE-RUN THE BENCHMARK' },
  ];
  const DUR = 11000;
  let W = 0, H = 0, cur = 0, st = 0, elapsed = 0, playing = !reduce, hover = false, visible = false, last = 0, shownM = '';
  const mouse = { x: -1e4, y: -1e4 };
  // per-scene state
  let failRun = -1, parts = [], sparks = [], crash = null, autoCrashed = false, gateE = [0, 0, 0], chart = [];

  /* ---------- helpers ---------- */
  const font = (w, s) => (x.font = `${w} ${s}px ${FONT}`);
  function txt(s, X, Y, col, align = 'center', base = 'middle') { x.fillStyle = col; x.textAlign = align; x.textBaseline = base; x.fillText(s, X, Y); x.textBaseline = 'alphabetic'; }
  function glowDot(X, Y, r, col, blur = 12) { x.shadowColor = col; x.shadowBlur = blur; x.fillStyle = col; x.beginPath(); x.arc(X, Y, r, 0, 6.283); x.fill(); x.shadowBlur = 0; }
  function hud(s, col) { font(600, W < 600 ? 10.5 : 12); txt(s, 18, H - 18, col, 'left'); }
  const narrow = () => W < 640;

  /* ---------- scene 1: orchestrated DAG with failure + alert + retry ---------- */
  const DAG = {
    n: [['Sources', 'Multi-source datasets ingested'], ['ADLS', 'Unified in Azure Data Lake'], ['PySpark', 'Orchestrated PySpark transformations'],
      ['Quality', 'Data quality checks on every run'], ['Synapse', 'Curated for analytics in Azure Synapse'], ['Alerts', 'SLA monitoring and failure alerts']],
    e: [[0, 1], [1, 2], [2, 3], [3, 4], [3, 5]],
    wide: [[.1, .52], [.3, .52], [.5, .52], [.7, .52], [.9, .52], [.7, .8]],
    nar: [[.27, .3], [.73, .3], [.73, .52], [.27, .52], [.27, .74], [.73, .74]],
  };
  const RUN = 5600, STEP = 620, FAIL = 1100;
  function dagState() {
    const run = Math.floor(st / RUN), tt = st % RUN, fail = run === failRun || (failRun < 0 && run % 3 === 1);
    const s = [];
    for (let i = 0; i < 5; i++) {
      let t0 = 300 + i * STEP; if (fail && i > 3) t0 += FAIL;
      if (fail && i === 3) {
        s.push(tt < t0 ? 'idle' : tt < t0 + 450 ? 'run' : tt < t0 + 450 + FAIL - 400 ? 'fail' : tt < t0 + STEP + FAIL ? 'retry' : 'done');
      } else s.push(tt < t0 ? 'idle' : tt < t0 + STEP ? 'run' : 'done');
    }
    const q0 = 300 + 3 * STEP;
    s.push(fail && tt >= q0 + 450 && tt < q0 + 450 + FAIL - 400 ? 'alert' : s[3] === 'done' ? 'watch' : 'idle');
    return { s, run, tt, fail, p: s.map((v, i) => v === 'run' || v === 'retry' ? Math.min(1, ((tt - (300 + i * STEP + (fail && i > 3 ? FAIL : 0))) % STEP) / STEP) : 0) };
  }
  function drawDag(ts) {
    const c = PROJ[0].c, S = dagState(), L = narrow() ? DAG.nar : DAG.wide;
    const nw = narrow() ? W * .38 : Math.min(150, W * .14), nh = narrow() ? 46 : 54;
    const P = L.map(([u, v]) => [u * W, v * H]);
    const colOf = st => st === 'done' || st === 'watch' ? GOOD : st === 'fail' || st === 'alert' ? BAD : st === 'run' || st === 'retry' ? c : IDLE;
    // orchestrator rail
    const ry = narrow() ? H * .1 : H * .18, rx0 = P[0][0] - nw / 2, rx1 = narrow() ? P[1][0] + nw / 2 : P[4][0] + nw / 2;
    x.strokeStyle = hexA('#818cf8', .45); x.lineWidth = 1; x.setLineDash([4, 6]); x.beginPath(); x.roundRect(rx0, ry - 15, rx1 - rx0, 30, 15); x.stroke(); x.setLineDash([]);
    font(700, narrow() ? 10.5 : 12); txt('Apache Airflow  ·  orchestration & scheduling', (rx0 + rx1) / 2, ry, '#a5b4fc');
    const act = S.s.findIndex(v => v === 'run' || v === 'retry' || v === 'fail');
    for (let i = 0; i < 5; i++) {
      const on = i === act; x.strokeStyle = hexA('#818cf8', on ? .6 : .12); x.setLineDash([2, 5]);
      x.beginPath(); x.moveTo(P[i][0], ry + 15); x.lineTo(P[i][0], P[i][1] - nh / 2); x.stroke(); x.setLineDash([]);
      if (on) glowDot(P[i][0], ry + 15 + ((ts * .08) % (P[i][1] - nh / 2 - ry - 15)), 2, '#a5b4fc');
    }
    // edges + packets
    DAG.e.forEach(([a, b], k) => {
      const lit = S.s[a] === 'done', bad = S.s[b] === 'alert', col = bad ? BAD : lit ? c : IDLE;
      const ax = P[a][0], ay = P[a][1], bx = P[b][0], by = P[b][1];
      x.strokeStyle = hexA(col, lit || bad ? .6 : .5); x.lineWidth = lit ? 2 : 1.5; x.beginPath(); x.moveTo(ax, ay); x.lineTo(bx, by); x.stroke();
      if ((lit && S.s[b] !== 'idle') || bad) for (let q = 0; q < 3; q++) {
        const u = ((ts * .0007) + q / 3 + k * .13) % 1; glowDot(ax + (bx - ax) * u, ay + (by - ay) * u, 2.2, bad ? BAD : '#fff', 10);
      }
    });
    // nodes
    let tip = null;
    DAG.n.forEach(([name, desc], i) => {
      const [X, Y] = P[i], sti = S.s[i], col = colOf(sti), hot = Math.abs(mouse.x - X) < nw / 2 && Math.abs(mouse.y - Y) < nh / 2;
      if (hot) tip = { X, Y, desc, col };
      const pulse = sti === 'run' || sti === 'retry' || sti === 'alert' || sti === 'fail' ? .5 + .5 * Math.sin(ts * .012) : 0;
      x.shadowColor = col; x.shadowBlur = sti === 'idle' ? 0 : 14 + pulse * 16 + (hot ? 10 : 0);
      const g = x.createLinearGradient(X, Y - nh / 2, X, Y + nh / 2); g.addColorStop(0, '#11203f'); g.addColorStop(1, '#0a1328');
      x.fillStyle = g; x.beginPath(); x.roundRect(X - nw / 2, Y - nh / 2, nw, nh, 12); x.fill(); x.shadowBlur = 0;
      x.strokeStyle = hexA(col, sti === 'idle' ? (hot ? 1 : .8) : 1); x.lineWidth = hot ? 2 : 1.5; x.stroke();
      if (S.p[i] > 0) { x.fillStyle = hexA(col, .9); x.fillRect(X - nw / 2 + 10, Y + nh / 2 - 6, (nw - 20) * S.p[i], 2); }
      font(700, narrow() ? 12 : 14); txt(name, X, Y - 7, sti === 'idle' ? '#8fa0c2' : '#fff');
      const lab = { idle: 'queued', run: 'running', retry: 'retrying', done: 'succeeded', fail: 'check failed', alert: 'alert sent', watch: 'monitoring' }[sti];
      font(600, 10); txt(lab, X, Y + 10, hexA(col === IDLE ? '#8fa0c2' : col, .95));
      glowDot(X + nw / 2 - 10, Y - nh / 2 + 10, 3, col === IDLE ? '#3a4f7a' : col, col === IDLE ? 0 : 8);
    });
    if (S.s[5] === 'alert') { const [X, Y] = P[5], f = (ts * .0015) % 1; x.strokeStyle = hexA(BAD, .6 * (1 - f)); x.lineWidth = 2; x.beginPath(); x.roundRect(X - nw / 2 - f * 18, Y - nh / 2 - f * 18, nw + f * 36, nh + f * 36, 12 + f * 10); x.stroke(); }
    if (tip) {
      font(600, 12); const w = x.measureText(tip.desc).width + 24, X = Math.max(10, Math.min(W - w - 10, tip.X - w / 2)), Y = tip.Y - nh / 2 - 40;
      x.fillStyle = 'rgba(7,12,24,.92)'; x.beginPath(); x.roundRect(X, Y, w, 28, 14); x.fill(); x.strokeStyle = hexA(tip.col === IDLE ? c : tip.col, .8); x.lineWidth = 1; x.stroke();
      txt(tip.desc, X + w / 2, Y + 14.5, '#fff');
    }
    const done = S.s[4] === 'done';
    hud(S.s[5] === 'alert' ? '▲ Quality check failed → alert sent → retrying' : S.s[3] === 'retry' ? '↻ Retrying quality checks' : done ? `✓ Run ${S.run + 1} complete · SLA met` : `● Run ${S.run + 1} in progress`,
      S.s[5] === 'alert' ? BAD : done ? GOOD : '#8fa0c2');
  }

  /* ---------- scene 2: streaming with dedupe, checkpoint, crash + recovery ---------- */
  const GATES = [['Kafka', 'event topics'], ['Spark', 'structured streaming'], ['Kinesis', 'delivery']];
  function drawStream(ts, dt) {
    const c = PROJ[1].c, nar = narrow(), gx = (nar ? [.1, .37, .61] : [.12, .38, .61]).map(v => v * W), bx0 = W * (nar ? .72 : .74), bx1 = W * .965;
    const top = H * .22, bot = H * .78, mid = (top + bot) / 2, sx = gx[1];
    if (!crash && !autoCrashed && st > 5200 && !reduce) { autoCrashed = true; crash = { t: 0 }; }
    if (crash) { crash.t += dt; if (crash.t > 3400) crash = null; }
    const down = crash && crash.t < 1700, recov = crash && crash.t >= 1700;
    // spawn events (faster near the cursor)
    let rate = .045; const near = mouse.x > -1e3 && mouse.x < sx;
    if (near) rate *= 2.2;
    if (!reduce) for (let n = Math.floor(rate * dt + Math.random()); n > 0; n--) {
      const y = near && Math.random() < .6 ? Math.max(top + 8, Math.min(bot - 8, mouse.y + (Math.random() - .5) * 40)) : top + 10 + Math.random() * (bot - top - 20);
      parts.push({ x: -4, y, by: y, v: .14 + Math.random() * .1, dup: Math.random() < .14, a: 1, k: Math.random() * 6 });
    }
    // lane
    const lg = x.createLinearGradient(0, 0, bx0, 0); lg.addColorStop(0, hexA(c, 0)); lg.addColorStop(.5, hexA(c, .06)); lg.addColorStop(1, hexA(c, .02));
    x.fillStyle = lg; x.fillRect(0, top, bx0, bot - top);
    // gates
    GATES.forEach(([n, s], i) => {
      const X = gx[i], isS = i === 1, col = isS && down ? BAD : isS && recov ? GOOD : c, e = gateE[i]; gateE[i] *= Math.pow(.9, dt / 16.7);
      const g = x.createLinearGradient(X, top, X, bot); g.addColorStop(0, hexA(col, 0)); g.addColorStop(.5, hexA(col, .55 + e * .4)); g.addColorStop(1, hexA(col, 0));
      x.fillStyle = g; x.shadowColor = col; x.shadowBlur = 10 + e * 20; x.beginPath(); x.roundRect(X - 3, top, 6, bot - top, 3); x.fill(); x.shadowBlur = 0;
      font(800, nar ? 12 : 14); txt(n, X, top - 30, isS && down ? BAD : '#fff');
      font(600, 10); txt(isS && down ? 'executor lost' : isS && recov ? 'restored' : s, X, top - 14, hexA(isS && (down || recov) ? col : '#8fa0c2', 1));
    });
    // checkpoint ring around Spark
    const cr = nar ? 26 : 34;
    x.save(); x.translate(sx, mid); x.rotate(ts * .001); x.setLineDash([3, 7]); x.strokeStyle = hexA(recov ? GOOD : '#fbbf24', recov ? .9 : .55); x.lineWidth = 1.5;
    x.beginPath(); x.arc(0, 0, cr + (recov ? Math.sin(crash.t * .01) * 4 : 0), 0, 6.283); x.stroke(); x.restore(); x.setLineDash([]);
    font(700, 9.5); txt('CHECKPOINT', sx, mid + cr + 14, hexA('#fbbf24', .85));
    if (recov) { const f = Math.min(1, (crash.t - 1700) / 900); x.strokeStyle = hexA(GOOD, .7 * (1 - f)); x.lineWidth = 2; x.beginPath(); x.arc(sx, mid, cr + f * 120, 0, 6.283); x.stroke(); }
    // events
    for (let i = parts.length - 1; i >= 0; i--) {
      const p = parts[i];
      if (down && p.x < sx - 10 && p.x + p.v * dt >= sx - 10) { p.x = sx - 10 - Math.random() * 30; } // backpressure: queue up before Spark
      else p.x += p.v * dt * (recov ? 1.6 : 1);
      p.y = p.by + Math.sin(p.x * .02 + p.k) * 4;
      gx.forEach((X, g) => { if (Math.abs(p.x - X) < p.v * dt) gateE[g] = Math.min(1, gateE[g] + .08); });
      if (p.dup && p.x > sx && p.a === 1) { p.a = .99; for (let s = 0; s < 5; s++) sparks.push({ x: p.x, y: p.y, vx: (Math.random() - .2) * .15, vy: (Math.random() - .5) * .2, a: 1 }); }
      if (p.a < 1) p.a -= .05;
      if (p.a <= 0 || p.x > bx0) { parts.splice(i, 1); continue; }
      const col = p.dup ? BAD : p.x > sx ? GOOD : c;
      x.globalAlpha = p.a; x.strokeStyle = hexA(col, .35); x.lineWidth = 1.5; x.beginPath(); x.moveTo(p.x - 14, p.y); x.lineTo(p.x, p.y); x.stroke();
      glowDot(p.x, p.y, p.dup ? 2.8 : 2.2, col, 8); x.globalAlpha = 1;
    }
    for (let i = sparks.length - 1; i >= 0; i--) { const s = sparks[i]; s.x += s.vx * dt; s.y += s.vy * dt; s.a -= dt * .003; if (s.a <= 0) { sparks.splice(i, 1); continue; } x.globalAlpha = s.a; glowDot(s.x, s.y, 1.4, BAD, 6); x.globalAlpha = 1; }
    // Power BI live panel
    const py0 = top, ph = bot - top;
    x.fillStyle = '#0a1328'; x.strokeStyle = hexA(c, .5); x.lineWidth = 1.2; x.beginPath(); x.roundRect(bx0, py0, bx1 - bx0, ph, 12); x.fill(); x.stroke();
    font(800, nar ? 12 : 14); txt('Power BI', (bx0 + bx1) / 2, top - 30, '#fff'); font(600, 10); txt('live metrics', (bx0 + bx1) / 2, top - 14, '#8fa0c2');
    if (!down) { if (!chart.length || ts - chart.t > 90) { chart.push(.5 + Math.sin(ts * .0011) * .22 + Math.sin(ts * .0047) * .1 + (Math.random() - .5) * .08); chart.t = ts; if (chart.length > 40) chart.shift(); } }
    const cw = bx1 - bx0 - 20;
    for (let i = 0; i < 6; i++) { const h = ph * .18 * (.4 + .6 * Math.abs(Math.sin(i * 1.3 + ts * .001))); x.fillStyle = hexA(c, .22); x.fillRect(bx0 + 10 + i * cw / 6 + 2, bot - 10 - h, cw / 6 - 4, h); }
    x.beginPath(); chart.forEach((v, i) => { const X = bx0 + 10 + cw * i / 39, Y = py0 + 14 + (ph * .62) * (1 - v); i ? x.lineTo(X, Y) : x.moveTo(X, Y); });
    x.strokeStyle = c; x.lineWidth = 2; x.shadowColor = c; x.shadowBlur = 10; x.stroke(); x.shadowBlur = 0;
    if (chart.length) glowDot(bx0 + 10 + cw * (chart.length - 1) / 39, py0 + 14 + ph * .62 * (1 - chart[chart.length - 1]), 3, '#fff', 12);
    hud(down ? '▲ Spark executor lost · events held upstream, nothing dropped' : recov ? '✓ Replayed from checkpoint · no loss, no duplicates' : '● Duplicates dropped · checkpointed · exactly-once',
      down ? BAD : GOOD);
  }

  /* ---------- scene 3: benchmark race ---------- */
  const OPT = ['Partition pruning', 'Caching', 'Serverless compute'];
  function drawRace(ts) {
    const c = PROJ[2].c, nar = narrow(), RACE = 3200, r0 = 2400;
    // optimization switches
    OPT.forEach((n, i) => {
      const on = st > 500 + i * 550, X = nar ? 18 : W * .06, Y = nar ? H * (.1 + i * .085) : H * (.3 + i * .16), sw = 34, sh = 18;
      const k = Math.min(1, Math.max(0, (st - 500 - i * 550) / 250));
      x.fillStyle = on ? hexA(c, .25) : '#ffffff10'; x.strokeStyle = on ? c : IDLE; x.lineWidth = 1.2; x.beginPath(); x.roundRect(X, Y - sh / 2, sw, sh, 9); x.fill(); x.stroke();
      glowDot(X + 9 + k * 16, Y, 6, on ? c : '#5b6b8c', on ? 12 : 0);
      font(600, nar ? 12 : 13); txt(n, X + sw + 12, Y, on ? '#fff' : '#8fa0c2', 'left');
    });
    // bars
    const bx = nar ? W * .2 : W * .38, bl = W * (nar ? .74 : .55), y1 = nar ? H * .52 : H * .38, y2 = nar ? H * .7 : H * .6, bh = nar ? 22 : 28;
    const t = Math.max(0, st - r0), full = Math.min(1, t / RACE);
    [['Before', 100, y1, '#64748b'], ['After', 60, y2, c]].forEach(([n, v, y, col]) => {
      const p = Math.min(v / 100, full), done = full >= v / 100;
      x.fillStyle = '#ffffff0a'; x.beginPath(); x.roundRect(bx, y - bh / 2, bl, bh, bh / 2); x.fill();
      if (p > 0) {
        const g = x.createLinearGradient(bx, 0, bx + bl, 0); g.addColorStop(0, hexA(col, .35)); g.addColorStop(1, col);
        x.fillStyle = g; x.shadowColor = col; x.shadowBlur = done ? 22 : 8; x.beginPath(); x.roundRect(bx, y - bh / 2, Math.max(bh, bl * p), bh, bh / 2); x.fill(); x.shadowBlur = 0;
        if (!done) { const sx = bx + bl * p - 30; const sg = x.createLinearGradient(sx, 0, sx + 30, 0); sg.addColorStop(0, 'rgba(255,255,255,0)'); sg.addColorStop(1, 'rgba(255,255,255,.5)'); x.fillStyle = sg; x.fillRect(Math.max(bx, sx), y - bh / 2 + 2, 30, bh - 4); }
      }
      font(700, nar ? 12 : 13); txt(n, bx - 12, y, '#cfd8ee', 'right');
      font(800, nar ? 13 : 15); txt(done ? `${v}  ✓` : String(Math.round(full * 100)), bx + Math.max(bh, bl * p) + 10, y, done ? '#fff' : '#8fa0c2', 'left');
    });
    font(600, 10.5); txt('Query execution time, indexed to baseline = 100', bx, (nar ? H * .82 : H * .76), '#5b6b8c', 'left');
    if (full >= 1) {
      const k = Math.min(1, (t - RACE) / 500), s = 1 + (1 - k) * .4;
      x.save(); x.translate(bx + bl * .6 + (nar ? 0 : 60), (y1 + y2) / 2); x.scale(s, s); x.globalAlpha = k;
      font(800, nar ? 22 : 30); x.shadowColor = c; x.shadowBlur = 24; txt('−40%', 0, 0, c); x.shadowBlur = 0; x.restore(); x.globalAlpha = 1;
    }
    hud(st < r0 ? '● Applying optimizations' : full < 1 ? '● Running benchmark query' : '✓ Faster queries · lower cloud spend', st < r0 || full < 1 ? '#8fa0c2' : GOOD);
  }

  /* ---------- control ---------- */
  function size() {
    const d = Math.min(devicePixelRatio || 1, 2); W = stage.clientWidth; H = stage.clientHeight;
    cv.width = W * d; cv.height = H * d; x.setTransform(d, 0, 0, d, 0, 0);
  }
  function reset() { st = 0; parts = []; sparks = []; crash = null; autoCrashed = false; failRun = -1; gateE = [0, 0, 0]; chart = []; }
  function go(i) {
    cur = (i + 3) % 3; elapsed = 0; reset(); shownM = '';
    const p = PROJ[cur];
    $$('#mcChips .chip').forEach((c, j) => c.classList.toggle('active', j === cur));
    $('#mcCount').textContent = `0${cur + 1} / 03`;
    $('#mcHint').textContent = p.hint;
    info.style.setProperty('--pc', p.c);
    info.classList.add('out');
    clearTimeout(go.t);
    go.t = setTimeout(() => {
      $('#mcTag').textContent = p.tag; $('#mcTitle').textContent = p.t; $('#mcText').textContent = p.d;
      $('#mcTags').innerHTML = p.tags.map(t => `<span>${t}</span>`).join('');
      $('#mcMl').textContent = p.ml;
      info.classList.remove('out');
    }, last ? 260 : 0);
  }
  function stopPlay() { playing = false; $('#mcPlayIco').innerHTML = '<path d="M8 5l11 7-11 7z"/>'; $('#mcPlay').setAttribute('aria-label', 'Play autoplay'); }
  $('#mcChips').addEventListener('click', e => { const c = e.target.closest('.chip'); if (c) { go(+c.dataset.i); } });
  $('#mcNext').addEventListener('click', () => go(cur + 1));
  $('#mcPrev').addEventListener('click', () => go(cur - 1));
  $('#mcPlay').addEventListener('click', () => {
    playing = !playing;
    $('#mcPlayIco').innerHTML = playing ? '<path d="M9 6v12M15 6v12"/>' : '<path d="M8 5l11 7-11 7z"/>';
    $('#mcPlay').setAttribute('aria-label', playing ? 'Pause autoplay' : 'Play autoplay');
  });
  stage.addEventListener('pointermove', e => { const r = cv.getBoundingClientRect(); mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top; });
  stage.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') hover = true; });
  stage.addEventListener('pointerleave', () => { hover = false; mouse.x = mouse.y = -1e4; });
  stage.addEventListener('click', () => {
    elapsed = 0;
    if (cur === 0) { const run = Math.floor(st / RUN) + 1; st = run * RUN; failRun = run; }
    else if (cur === 1) { if (!crash) { crash = { t: 0 }; autoCrashed = true; } }
    else st = 0;
  });
  stage.addEventListener('keydown', e => {
    if (e.key === 'ArrowRight') { e.preventDefault(); go(cur + 1); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); go(cur - 1); }
  });

  function frame(ts) {
    requestAnimationFrame(frame);
    const dt = Math.min(64, ts - (last || ts)); last = ts;
    if (!visible) return;
    st += dt;
    if (playing && !hover && !reduce) {
      elapsed += dt; $('#mcProg').style.width = Math.min(100, elapsed / DUR * 100) + '%';
      if (elapsed >= DUR) go(cur + 1);
    }
    // metric count-up
    const p = PROJ[cur], m = p.m ? Math.round(p.m * (1 - Math.pow(1 - Math.min(1, st / 1400), 3))) + '%' : p.mt;
    if (m !== shownM) { shownM = m; $('#mcMetric').textContent = m; }
    x.clearRect(0, 0, W, H);
    [drawDag, drawStream, drawRace][cur](ts, dt);
  }

  size();
  if (!playing) stopPlay();
  go(0);
  new IntersectionObserver(e => { visible = e[0].isIntersecting; }).observe(stage);
  let rz; addEventListener('resize', () => { clearTimeout(rz); rz = setTimeout(size, 150); });
  requestAnimationFrame(frame);
})();
})();

