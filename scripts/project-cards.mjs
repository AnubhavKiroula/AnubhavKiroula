// Renders terminal-style project cards to assets/projects/*.svg.
// Edit PROJECTS, then run: node scripts/project-cards.mjs
import { mkdir, writeFile } from 'node:fs/promises';

const PROJECTS = [
  {
    slug: 'safetypulse', path: '~/pxa-labs/safetypulse', name: 'SafetyPulse',
    tag: 'Lexsi AI Safety Hackathon 2026 · 9th globally',
    desc: 'LLM safety-drift monitor. Scores every fine-tuning checkpoint with a Circuit Integrity Score; flagged each unsafe held-out checkpoint 1–3 checkpoints before attack success rose. pip install safetypulse · 186 tests in CI.',
    stack: 'Python · PyTorch · Hugging Face · PEFT/LoRA',
  },
  {
    slug: 'data-cleaning-openenv', path: '~/data-cleaning-openenv', name: 'Data Cleaning RL Env',
    tag: 'Meta × PyTorch finalist · paper selected for publication',
    desc: 'OpenEnv-compliant RL environment for tabular data cleaning: 6 actions, 3 graded tasks. Extended into a 5-agent system with a PyTorch DQN, a FastAPI + PostgreSQL backend and a React UI.',
    stack: 'Python · PyTorch · OpenEnv · FastAPI · React',
  },
  {
    slug: 'allotmate', path: '~/allotmate', name: 'AllotMate',
    tag: 'Team lead of 4 · fair elective allocation',
    desc: 'Gale–Shapley matching with a blocking-pair audit. On 1,500 synthetic students, first-come-first-served left 1,336 blocking pairs; the engine left 0. AVL tree, threaded BST, heap and hash table hand-written.',
    stack: 'C++17 · PostgreSQL 16 · CMake · Docker',
  },
  {
    slug: 'token-bucket', path: '~/token-bucket-rate-limiter', name: 'Token Bucket Limiter',
    tag: 'Distributed rate limiting',
    desc: 'Atomic Redis Lua scripts keep bucket state consistent across load-balanced instances. Live SSE dashboard, Prometheus metrics, Artillery load profile up to 500+ req/s, CI on Node 18/20/22.',
    stack: 'Node.js · TypeScript · Redis · Docker · Prometheus',
  },
  {
    slug: 'mandate', path: '~/pxa-labs/mandate', name: 'Mandate',
    tag: 'PayPal AI Hackathon · team of 5',
    desc: 'Spending guardrails for AI shopping agents: every agent purchase is checked against user-set limits before a PayPal sandbox payment. I owned the LLM component.',
    stack: 'LLM · PayPal sandbox',
  },
];

const W = 414, H = 200, WRAP = 56, MAX_LINES = 4;
const MONO = "ui-monospace,SFMono-Regular,'SF Mono',Menlo,Consolas,monospace";
const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);

function wrap(text) {
  const lines = [''];
  for (const word of text.split(' ')) {
    const cur = lines[lines.length - 1];
    if (cur && `${cur} ${word}`.length > WRAP) lines.push(word); else lines[lines.length - 1] = cur ? `${cur} ${word}` : word;
  }
  if (lines.length > MAX_LINES) throw new Error(`Description too long (${lines.length} lines): ${text}`);
  return lines;
}

function card(p) {
  const desc = wrap(p.desc).map((l, i) => `<text x="20" y="${108 + i * 17}">${esc(l)}</text>`).join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(`${p.name}: ${p.desc}`)}">
<style>.cursor{animation:blink 1s steps(1) infinite}@keyframes blink{50%{opacity:0}}</style>
<defs><radialGradient id="g" cx=".9" cy="0" r=".9"><stop offset="0" stop-color="#0e7490" stop-opacity=".28"/><stop offset="1" stop-color="#0d1117" stop-opacity="0"/></radialGradient></defs>
<rect x=".5" y=".5" width="${W - 1}" height="${H - 1}" rx="10" fill="#0d1117" stroke="#30363d"/>
<rect x=".5" y=".5" width="${W - 1}" height="${H - 1}" rx="10" fill="url(#g)"/>
<path d="M.5 30h${W - 1}" stroke="#30363d"/>
<circle cx="18" cy="15" r="5" fill="#ff5f57"/><circle cx="34" cy="15" r="5" fill="#febc2e"/><circle cx="50" cy="15" r="5" fill="#28c840"/>
<g font-family="${MONO}">
<text x="${W / 2}" y="19" text-anchor="middle" font-size="11" fill="#8b949e">${esc(p.path)}</text>
<text x="20" y="60" font-size="15" font-weight="700" fill="#7dd3fc"><tspan fill="#3fb950">$</tspan> ${esc(p.name)}</text>
<text x="20" y="82" font-size="11.5" fill="#f2cc60">▸ ${esc(p.tag)}</text>
<g font-size="11.5" fill="#c9d1d9">${desc}</g>
<text x="20" y="${H - 16}" font-size="11" fill="#8b949e">${esc(p.stack)}<tspan class="cursor" fill="#7dd3fc"> ▋</tspan></text>
</g>
</svg>
`;
}

const outDir = new URL('../assets/projects/', import.meta.url);
await mkdir(outDir, { recursive: true });
await Promise.all(PROJECTS.map((p) => writeFile(new URL(`${p.slug}.svg`, outDir), card(p))));
console.log(`Wrote ${PROJECTS.length} cards to assets/projects/`);
