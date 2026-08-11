import { BlogPost } from '@/types';

export const blogPosts: BlogPost[] = [
  {
    id: 8,
    slug: 'rag-explained-ai-learns-documents',
    iconName: 'Bot',
    tag: 'AI',
    tagColor: '#06b6d4',
    date: 'August 2026',
    isoDate: '2026-08-11',
    title: 'RAG, Explained — How AI Learns Your Documents',
    excerpt: 'A plain-language walkthrough of how Retrieval-Augmented Generation (RAG) lets a language model search your own data before it answers — with every stage shown as a diagram.',
    readTime: '8 min read',
    coming: false,
    author: {
      name: 'Ashwani Vishwakarma',
      role: 'Software Developer & Automation Specialist',
      url: 'https://ashwani.online',
    },
    content: `
<style>
  @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400;500;600&display=swap');

  .rag-article-container {
    --bg-panel: #101828;
    --bg-panel-2: #141E33;
    --line: #223047;
    --text: #E7ECF5;
    --text-dim: #8B98B3;
    --cyan: #4FD1E8;
    --amber: #F5A742;
    --violet: #9B8CFF;
    --font-display: 'Space Grotesk', sans-serif;
    --font-mono: 'JetBrains Mono', monospace;
    color: var(--text);
  }

  .rag-article-container .wrap { max-width: 920px; margin: 0 auto; padding: 0 28px; position:relative; z-index:1; }

  .rag-article-container h1,
  .rag-article-container h2,
  .rag-article-container h3 { font-family: var(--font-display); font-weight:600; letter-spacing:-0.01em; color: var(--text); }

  .rag-article-container .eyebrow {
    font-family: var(--font-mono);
    font-size: 12px;
    letter-spacing: 0.14em;
    text-transform: uppercase;
    color: var(--cyan);
    display:flex; align-items:center; gap:10px;
  }
  .rag-article-container .eyebrow::before {
    content:"";
    width:18px; height:1px; background: var(--cyan);
    display:inline-block;
  }

  /* ---------------- HERO ---------------- */
  .rag-article-container .hero {
    min-height: 92vh;
    display:flex; flex-direction:column; justify-content:center;
    padding: 80px 0 60px;
    position:relative;
  }
  .rag-article-container .hero h1 {
    font-size: clamp(38px, 6vw, 64px);
    line-height: 1.05;
    margin: 22px 0 20px;
  }
  .rag-article-container .hero h1 span { color: var(--cyan); }
  .rag-article-container .hero p.sub {
    max-width: 560px;
    color: var(--text-dim);
    font-size: 17px;
  }

  .rag-article-container .pipe {
    margin-top: 56px;
    display:flex;
    align-items:center;
    position:relative;
    padding: 26px 0;
  }
  .rag-article-container .pipe-line {
    position:absolute;
    left:0; right:0; top:50%;
    height:2px;
    background: linear-gradient(90deg, transparent, var(--line) 8%, var(--line) 92%, transparent);
    transform: translateY(-50%);
    z-index:0;
  }
  .rag-article-container .pipe-dot {
    position:absolute; top:50%; width:8px; height:8px; border-radius:50%;
    background: var(--cyan);
    box-shadow: 0 0 12px 2px rgba(79,209,232,0.7);
    transform: translateY(-50%);
    animation: travel 3.2s linear infinite;
  }
  @keyframes travel {
    0% { left:0%; opacity:0; }
    5% { opacity:1; }
    95% { opacity:1; }
    100% { left:100%; opacity:0; }
  }
  .rag-article-container .pipe-stops {
    position:relative; z-index:1;
    display:flex; justify-content:space-between; width:100%;
  }
  .rag-article-container .pipe-stop { text-align:center; width: 24%; }
  .rag-article-container .pipe-stop .node {
    width:52px; height:52px; border-radius:50%;
    background: var(--bg-panel);
    border: 1px solid var(--line);
    display:flex; align-items:center; justify-content:center;
    margin: 0 auto 10px;
    font-family: var(--font-mono); font-size: 18px;
    color: var(--cyan);
  }
  .rag-article-container .pipe-stop .label { font-family: var(--font-mono); font-size: 11.5px; color: var(--text-dim); text-transform:uppercase; letter-spacing:0.06em; }

  @media (max-width: 640px) {
    .rag-article-container .pipe-stop .label { font-size: 9.5px; }
  }

  /* ---------------- SECTIONS ---------------- */
  .rag-article-container section { padding: 90px 0; border-top: 1px solid var(--line); background: transparent; }
  .rag-article-container section > .eyebrow { margin-bottom: 14px; }
  .rag-article-container section h2 { font-size: clamp(26px, 3.4vw, 34px); margin-bottom: 16px; margin-top:0; }
  .rag-article-container section .lede { color: var(--text-dim); max-width: 620px; margin-bottom: 40px; font-size: 15.5px; }

  /* ---- without/with compare ---- */
  .rag-article-container .compare { display:grid; grid-template-columns: 1fr 1fr; gap: 20px; }
  @media (max-width: 700px) { .rag-article-container .compare { grid-template-columns: 1fr; } }
  .rag-article-container .compare-card {
    background: var(--bg-panel);
    border: 1px solid var(--line);
    border-radius: 12px;
    padding: 26px;
  }
  .rag-article-container .compare-card.bad { border-color: rgba(245,167,66,0.25); }
  .rag-article-container .compare-card.good { border-color: rgba(79,209,232,0.3); }
  .rag-article-container .compare-tag { font-family: var(--font-mono); font-size: 11px; text-transform:uppercase; letter-spacing:0.08em; margin-bottom: 18px; display:inline-block; }
  .rag-article-container .compare-card.bad .compare-tag { color: var(--amber); }
  .rag-article-container .compare-card.good .compare-tag { color: var(--cyan); }
  .rag-article-container .mini-flow { display:flex; flex-direction:column; gap:0; }
  .rag-article-container .mini-step {
    font-family: var(--font-mono); font-size: 13px;
    padding: 12px 14px;
    background: var(--bg-panel-2);
    border-radius: 8px;
    border: 1px solid var(--line);
    color: var(--text);
  }
  .rag-article-container .mini-arrow { text-align:center; color: var(--text-dim); font-size:13px; padding: 6px 0; }
  .rag-article-container .mini-result { margin-top: 4px; font-size: 13.5px; color: var(--text-dim); font-style: italic; }
  .rag-article-container .compare-card.good .mini-result { color: var(--cyan); font-style: normal; }

  /* ---- two-phase blocks ---- */
  .rag-article-container .phase-grid { display:grid; grid-template-columns: 1fr 1fr; gap:20px; }
  @media (max-width: 700px) { .rag-article-container .phase-grid { grid-template-columns: 1fr; } }
  .rag-article-container .phase-card {
    background: var(--bg-panel);
    border: 1px solid var(--line);
    border-radius: 14px;
    padding: 28px;
    position: relative;
  }
  .rag-article-container .phase-num {
    font-family: var(--font-mono); font-size: 44px; font-weight:600;
    color: var(--line);
    line-height:1;
    margin-bottom: 10px;
  }
  .rag-article-container .phase-card h3 { font-size: 19px; margin-bottom:8px; margin-top:0; }
  .rag-article-container .phase-card p { color: var(--text-dim); font-size: 14.5px; }

  /* ---- vertical pipeline (indexing) ---- */
  .rag-article-container .vflow { display:flex; flex-direction:column; align-items:stretch; gap:0; max-width: 480px; margin: 0 auto; }
  .rag-article-container .vstep {
    display:flex; align-items:center; gap:16px;
    background: var(--bg-panel);
    border: 1px solid var(--line);
    border-radius: 10px;
    padding: 16px 18px;
  }
  .rag-article-container .vstep .idx {
    font-family: var(--font-mono); color: var(--cyan); font-size: 13px;
    width: 26px; flex-shrink:0;
  }
  .rag-article-container .vstep .txt strong { display:block; font-size: 14.5px; color: var(--text); }
  .rag-article-container .vstep .txt span { font-size: 13px; color: var(--text-dim); }
  .rag-article-container .vconnector { width:1px; height:22px; background: var(--line); margin-left: 33px; }

  /* ---- chunk demo ---- */
  .rag-article-container .chunk-doc {
    background: var(--bg-panel-2);
    border: 1px dashed var(--line);
    border-radius: 10px;
    padding: 18px;
    font-family: var(--font-mono);
    font-size: 13px;
    color: var(--text-dim);
    margin-bottom: 28px;
  }
  .rag-article-container .chunks-row { display:flex; gap:12px; flex-wrap:wrap; }
  .rag-article-container .chunk-pill {
    background: var(--bg-panel);
    border: 1px solid var(--line);
    border-left: 3px solid var(--cyan);
    border-radius: 8px;
    padding: 12px 14px;
    font-size: 13px;
    font-family: var(--font-mono);
    color: var(--text);
    flex: 1 1 200px;
  }

  /* ---- embedding vectors ---- */
  .rag-article-container .vec-compare { display:grid; grid-template-columns: 1fr auto 1fr; gap: 18px; align-items:center; }
  @media (max-width: 700px) { .rag-article-container .vec-compare { grid-template-columns: 1fr; } }
  .rag-article-container .vec-card {
    background: var(--bg-panel);
    border: 1px solid var(--line);
    border-radius: 12px;
    padding: 20px;
  }
  .rag-article-container .vec-card .sentence { font-size: 14px; margin-bottom: 12px; }
  .rag-article-container .vec-bars { display:flex; gap:4px; align-items:flex-end; height:46px; }
  .rag-article-container .vec-bars i { flex:1; background: var(--cyan); opacity:0.85; border-radius: 2px 2px 0 0; }
  .rag-article-container .vec-mid { text-align:center; color: var(--text-dim); font-family: var(--font-mono); font-size:12px; }
  .rag-article-container .vec-mid .approx { font-size: 22px; color: var(--cyan); display:block; margin-bottom:4px; }

  /* ---- vector db table ---- */
  .rag-article-container table.vdb {
    width:100%; border-collapse: collapse;
    font-family: var(--font-mono); font-size: 13px;
    background: var(--bg-panel);
    border: 1px solid var(--line);
    border-radius: 10px;
    overflow:hidden;
  }
  .rag-article-container table.vdb th {
    text-align:left; padding: 12px 16px;
    background: var(--bg-panel-2);
    color: var(--text-dim);
    font-weight:500; text-transform:uppercase; font-size:11px; letter-spacing:0.06em;
  }
  .rag-article-container table.vdb td { padding: 12px 16px; border-top: 1px solid var(--line); color: var(--text); }
  .rag-article-container table.vdb tr.hit td { color: var(--cyan); }
  .rag-article-container .score { font-weight:600; }

  /* ---- retrieval funnel ---- */
  .rag-article-container .funnel { display:flex; flex-direction:column; align-items:center; gap: 14px; margin: 30px 0; }
  .rag-article-container .funnel-row { display:flex; gap:12px; }
  .rag-article-container .funnel-item {
    font-family: var(--font-mono); font-size: 13px;
    padding: 10px 16px; border-radius: 8px;
    background: var(--bg-panel); border: 1px solid var(--line);
    color: var(--text-dim);
  }
  .rag-article-container .funnel-item.top { color: var(--cyan); border-color: rgba(79,209,232,0.4); }
  .rag-article-container .funnel-arrow-down { color: var(--text-dim); font-size: 18px; }

  /* ---- full pipeline diagram ---- */
  .rag-article-container .fullpipe {
    display:flex; flex-wrap:wrap; gap: 10px; align-items:center; justify-content:center;
    margin: 30px 0;
  }
  .rag-article-container .fp-node {
    font-family: var(--font-mono); font-size: 12.5px;
    background: var(--bg-panel); border: 1px solid var(--line);
    border-radius: 8px; padding: 10px 14px; text-align:center;
    color: var(--text);
  }
  .rag-article-container .fp-node.emph { border-color: var(--cyan); color: var(--cyan); }
  .rag-article-container .fp-arrow { color: var(--text-dim); font-size: 14px; }

  /* ---- rag vs llm ---- */
  .rag-article-container .vs-grid { display:grid; grid-template-columns: 1fr auto 1fr; gap: 18px; align-items:center; }
  @media (max-width:700px) { .rag-article-container .vs-grid { grid-template-columns: 1fr; } }
  .rag-article-container .vs-badge { text-align:center; font-family: var(--font-mono); color: var(--text-dim); }
  .rag-article-container .vs-card { background: var(--bg-panel); border:1px solid var(--line); border-radius:12px; padding:24px; }
  .rag-article-container .vs-card h4 { font-family: var(--font-mono); font-size: 12px; text-transform:uppercase; letter-spacing:0.08em; color: var(--text-dim); margin-bottom:16px; margin-top:0; }
  .rag-article-container .vs-steps div { font-size: 13.5px; padding: 8px 0; border-bottom: 1px solid var(--line); color: var(--text); }
  .rag-article-container .vs-steps div:last-child { border-bottom:none; }

  /* ---- closing mental model ---- */
  .rag-article-container .mantra {
    text-align:center;
    padding: 70px 0 100px;
  }
  .rag-article-container .mantra .eyebrow { justify-content:center; }
  .rag-article-container .mantra .eyebrow::before { display:none; }
  .rag-article-container .mantra-flow {
    font-family: var(--font-mono);
    font-size: clamp(13px, 2.4vw, 17px);
    color: var(--text);
    margin-top: 26px;
    display:flex; flex-wrap:wrap; justify-content:center; gap: 10px;
  }
  .rag-article-container .mantra-flow span.node { color: var(--cyan); }
  .rag-article-container .mantra-flow span.arrow { color: var(--text-dim); }

  .rag-article-container footer {
    text-align:center; padding: 30px 0 60px;
    color: var(--text-dim); font-size: 12.5px; font-family: var(--font-mono);
    border-top: none;
    background: transparent;
  }
</style>

<div class="rag-article-container">
  <div class="wrap">

    <!-- HERO -->
    <section class="hero" style="border-top:none; padding-top:60px;">
      <div class="eyebrow">Retrieval-Augmented Generation</div>
      <h1>Your AI doesn't know<br>your documents. <span>RAG fixes that.</span></h1>
      <p class="sub">A plain-language walkthrough of how RAG lets a language model search your own data before it answers — with every stage shown as a diagram, not a wall of text.</p>

      <div class="pipe">
        <div class="pipe-line">
          <div class="pipe-dot" style="animation-delay:0s;"></div>
          <div class="pipe-dot" style="animation-delay:1.1s;"></div>
          <div class="pipe-dot" style="animation-delay:2.2s;"></div>
        </div>
        <div class="pipe-stops">
          <div class="pipe-stop"><div class="node">?</div><div class="label">Question</div></div>
          <div class="pipe-stop"><div class="node">⌕</div><div class="label">Search</div></div>
          <div class="pipe-stop"><div class="node">▤</div><div class="label">Context</div></div>
          <div class="pipe-stop"><div class="node">✓</div><div class="label">Answer</div></div>
        </div>
      </div>
    </section>

    <!-- WHY -->
    <section>
      <div class="eyebrow">01 — The problem</div>
      <h2>A model can't answer questions about data it never saw</h2>
      <p class="lede">Ask a plain LLM about your college's attendance policy, and it guesses — because your policy PDF was never part of its training. RAG gives it a way to look that up first.</p>

      <div class="compare">
        <div class="compare-card bad">
          <span class="compare-tag">Without RAG</span>
          <div class="mini-flow">
            <div class="mini-step">"What is the attendance policy?"</div>
            <div class="mini-arrow">↓</div>
            <div class="mini-step">LLM (trained on the public internet)</div>
          </div>
          <div class="mini-result">→ generic guess, or "I don't know"</div>
        </div>
        <div class="compare-card good">
          <span class="compare-tag">With RAG</span>
          <div class="mini-flow">
            <div class="mini-step">"What is the attendance policy?"</div>
            <div class="mini-arrow">↓</div>
            <div class="mini-step">Search your college documents</div>
            <div class="mini-arrow">↓</div>
            <div class="mini-step">LLM + the relevant paragraph</div>
          </div>
          <div class="mini-result">→ answer grounded in your actual policy</div>
        </div>
      </div>
    </section>

    <!-- TWO PHASES -->
    <section>
      <div class="eyebrow">02 — Two phases</div>
      <h2>Every RAG system is built from two moving parts</h2>
      <p class="lede">One phase happens once, ahead of time. The other happens every time someone asks a question.</p>

      <div class="phase-grid">
        <div class="phase-card">
          <div class="phase-num">01</div>
          <h3>Indexing</h3>
          <p>Done in advance. Your documents are loaded, cut into chunks, converted to embeddings, and stored in a vector database — so they're ready to be searched later.</p>
        </div>
        <div class="phase-card">
          <div class="phase-num">02</div>
          <h3>Retrieval + Generation</h3>
          <p>Done at question time. The user's question is embedded, matched against stored chunks, and the best matches are handed to the LLM as context for its answer.</p>
        </div>
      </div>
    </section>

    <!-- INDEXING DETAIL -->
    <section>
      <div class="eyebrow">03 — Phase 1, in detail</div>
      <h2>Getting a document ready to be searched</h2>
      <p class="lede">You never paste a 100-page PDF into a prompt. Instead, it's broken down step by step.</p>

      <div class="vflow">
        <div class="vstep"><span class="idx">01</span><div class="txt"><strong>Document loader</strong><span>Opens the PDF / DOCX / webpage</span></div></div>
        <div class="vconnector"></div>
        <div class="vstep"><span class="idx">02</span><div class="txt"><strong>Text extraction</strong><span>Pulls out the raw text</span></div></div>
        <div class="vconnector"></div>
        <div class="vstep"><span class="idx">03</span><div class="txt"><strong>Text splitter</strong><span>Cuts it into smaller, manageable chunks</span></div></div>
        <div class="vconnector"></div>
        <div class="vstep"><span class="idx">04</span><div class="txt"><strong>Embedding model</strong><span>Turns each chunk into a vector of numbers</span></div></div>
        <div class="vconnector"></div>
        <div class="vstep"><span class="idx">05</span><div class="txt"><strong>Vector database</strong><span>Stores every chunk + its embedding</span></div></div>
      </div>
    </section>

    <!-- CHUNKING -->
    <section>
      <div class="eyebrow">04 — Chunking</div>
      <h2>Why documents get cut into pieces</h2>
      <p class="lede">Retrieval works at the chunk level — so a giant document becomes several small, independently searchable pieces.</p>

      <div class="chunk-doc">
        "The company provides employees with 24 paid leaves every year. Employees can take casual leave with manager approval. Sick leave requires a doctor's note. Maternity leave is 26 weeks..."
      </div>
      <div class="chunks-row">
        <div class="chunk-pill">Chunk 1 — "24 paid leaves every year"</div>
        <div class="chunk-pill">Chunk 2 — "casual leave, manager approval"</div>
        <div class="chunk-pill">Chunk 3 — "sick leave requires..."</div>
        <div class="chunk-pill">Chunk 4 — "maternity leave, 26 weeks"</div>
      </div>
    </section>

    <!-- EMBEDDINGS -->
    <section>
      <div class="eyebrow">05 — Embeddings</div>
      <h2>Turning meaning into numbers</h2>
      <p class="lede">An embedding model converts a sentence into a list of numbers that captures what it <em>means</em>. Sentences with similar meaning end up with similar numbers.</p>

      <div class="vec-compare">
        <div class="vec-card">
          <div class="sentence">"How many paid leaves do employees get?"</div>
          <div class="vec-bars">
            <i style="height:60%"></i><i style="height:30%"></i><i style="height:85%"></i><i style="height:45%"></i><i style="height:70%"></i><i style="height:20%"></i><i style="height:55%"></i>
          </div>
        </div>
        <div class="vec-mid"><span class="approx">≈</span>similar meaning<br>→ similar vectors</div>
        <div class="vec-card">
          <div class="sentence">"Employees receive 24 paid holidays."</div>
          <div class="vec-bars">
            <i style="height:58%"></i><i style="height:33%"></i><i style="height:80%"></i><i style="height:48%"></i><i style="height:66%"></i><i style="height:24%"></i><i style="height:52%"></i>
          </div>
        </div>
      </div>
    </section>

    <!-- VECTOR DB -->
    <section>
      <div class="eyebrow">06 — Vector database</div>
      <h2>Where all those embeddings live</h2>
      <p class="lede">Every chunk sits in the database next to its embedding, ready to be compared against future questions.</p>

      <table class="vdb">
        <tr><th>Chunk</th><th>Embedding (shortened)</th></tr>
        <tr><td>Leave policy</td><td>[0.21, -0.43, 0.87, …]</td></tr>
        <tr><td>Salary policy</td><td>[0.72, 0.05, -0.18, …]</td></tr>
        <tr><td>Insurance policy</td><td>[0.11, 0.60, 0.02, …]</td></tr>
        <tr><td>Work-from-home policy</td><td>[0.55, -0.22, 0.39, …]</td></tr>
      </table>
      <p class="lede" style="margin-top:20px; margin-bottom:0;">Common choices: Pinecone, Qdrant, Weaviate, Chroma, Milvus, or pgvector on Postgres.</p>
    </section>

    <!-- RETRIEVAL -->
    <section>
      <div class="eyebrow">07 — Phase 2, in detail</div>
      <h2>Finding the right chunk for a question</h2>
      <p class="lede">The question gets embedded too, then compared against everything in the database. Closest matches win.</p>

      <table class="vdb" style="margin-bottom:26px;">
        <tr><th>Result</th><th>Similarity</th></tr>
        <tr class="hit"><td>Leave Policy</td><td class="score">95%</td></tr>
        <tr class="hit"><td>Employee Handbook</td><td class="score">81%</td></tr>
        <tr><td>Salary Policy</td><td class="score">22%</td></tr>
      </table>

      <div class="funnel">
        <div class="funnel-row">
          <div class="funnel-item">Leave 95%</div>
          <div class="funnel-item">Handbook 81%</div>
          <div class="funnel-item">Salary 22%</div>
        </div>
        <div class="funnel-arrow-down">↓ keep only the top matches</div>
        <div class="funnel-row">
          <div class="funnel-item top">Leave Policy</div>
          <div class="funnel-item top">Employee Handbook</div>
        </div>
      </div>
    </section>

    <!-- GENERATION -->
    <section>
      <div class="eyebrow">08 — Generation</div>
      <h2>Handing the answer key to the LLM</h2>
      <p class="lede">The top chunks get pasted into the prompt as context, right alongside the user's original question.</p>

      <div class="chunk-doc" style="font-size:12.5px; line-height:1.7;">
  SYSTEM: Answer using only the provided context.<br><br>
  CONTEXT: "Employees receive 24 paid leaves per year. Leave must be requested through the HR portal."<br><br>
  USER: How many paid leaves do employees get?
      </div>
      <div class="compare-card good" style="max-width:480px;">
        <span class="compare-tag">Model's answer</span>
        <div style="font-size:14.5px;">"Employees receive <strong>24 paid leaves per year</strong>, requested through the HR portal."</div>
      </div>
    </section>

    <!-- FULL PIPELINE -->
    <section>
      <div class="eyebrow">09 — Putting it together</div>
      <h2>The complete pipeline, end to end</h2>
      <p class="lede">Indexing happens once, offline. Retrieval and generation happen live, every time someone asks something.</p>

      <div class="fullpipe">
        <div class="fp-node">Documents</div><div class="fp-arrow">→</div>
        <div class="fp-node">Loader</div><div class="fp-arrow">→</div>
        <div class="fp-node">Chunks</div><div class="fp-arrow">→</div>
        <div class="fp-node emph">Vector DB</div>
      </div>
      <div class="fullpipe">
        <div class="fp-node">User question</div><div class="fp-arrow">→</div>
        <div class="fp-node">Query embedding</div><div class="fp-arrow">→</div>
        <div class="fp-node">Similarity search</div><div class="fp-arrow">→</div>
        <div class="fp-node">Top chunks</div><div class="fp-arrow">→</div>
        <div class="fp-node emph">LLM</div><div class="fp-arrow">→</div>
        <div class="fp-node">Answer</div>
      </div>
    </section>

    <!-- RAG VS LLM -->
    <section>
      <div class="eyebrow">10 — The core difference</div>
      <h2>RAG doesn't retrain the model — it feeds it</h2>
      <p class="lede">Update your documents anytime; the underlying LLM never needs retraining.</p>

      <div class="vs-grid">
        <div class="vs-card">
          <h4>Normal LLM</h4>
          <div class="vs-steps">
            <div>User asks a question</div>
            <div>LLM answers from training memory</div>
            <div>Answer</div>
          </div>
        </div>
        <div class="vs-badge">vs</div>
        <div class="vs-card">
          <h4>RAG</h4>
          <div class="vs-steps">
            <div>User asks a question</div>
            <div>App searches your live data</div>
            <div>LLM answers using what it found</div>
          </div>
        </div>
      </div>
    </section>

    <!-- MENTAL MODEL -->
    <section class="mantra">
      <div class="eyebrow">The one thing to remember</div>
      <div class="mantra-flow">
        <span class="node">Documents</span><span class="arrow">→</span>
        <span class="node">Chunks</span><span class="arrow">→</span>
        <span class="node">Embeddings</span><span class="arrow">→</span>
        <span class="node">Vector DB</span><span class="arrow">→</span>
        <span class="node">Retrieve</span><span class="arrow">→</span>
        <span class="node">Context</span><span class="arrow">→</span>
        <span class="node">LLM</span><span class="arrow">→</span>
        <span class="node">Answer</span>
      </div>
    </section>

  </div>

  <footer>RAG, explained — for anyone learning it for the first time.</footer>
</div>
`
  },
  {
    id: 7,
    slug: 'full-stack-web-development-roadmap',
    iconName: 'Compass',
    tag: 'Roadmap',
    tagColor: '#8b5cf6',
    date: 'August 2026',
    isoDate: '2026-08-11',
    title: 'The Ultimate Full-Stack & AI Web Development Roadmap',
    excerpt: 'A comprehensive, modern guide to becoming a complete full-stack web developer in 2026, from frontend foundations and databases to AI integration and DevOps.',
    readTime: '10 min read',
    coming: false,
    author: {
      name: 'Ashwani Vishwakarma',
      role: 'Software Developer & Automation Specialist',
      url: 'https://ashwani.online',
    },
    content: `
<style>
.roadmap-container {
  font-family: var(--font-sans);
  color: var(--text-secondary);
  margin-top: 10px;
}

.roadmap-header-desc {
  font-size: 1.1rem;
  line-height: 1.7;
  color: var(--muted2);
  margin-bottom: 32px;
}

.rm-diagram-container {
  background: rgba(13, 17, 40, 0.4);
  border: 1.5px solid var(--border);
  border-radius: var(--radius-lg);
  padding: 24px;
  margin: 36px 0;
  box-shadow: var(--shadow-main);
  backdrop-filter: blur(10px);
}

[data-theme='light'] .rm-diagram-container {
  background: rgba(240, 242, 248, 0.6);
}

.rm-diagram-title {
  font-size: 0.95rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: var(--text-primary);
  margin-bottom: 20px;
  display: flex;
  align-items: center;
  gap: 8px;
}

.rm-diagram-title::before {
  content: '';
  display: inline-block;
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #8b5cf6;
  box-shadow: 0 0 8px #8b5cf6;
}

.rm-svg-flow {
  width: 100%;
  height: auto;
  display: block;
}

.rm-svg-node {
  cursor: pointer;
}

.rm-svg-node rect,
.rm-svg-node text {
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  transform-box: fill-box;
  transform-origin: center;
}

.rm-svg-node:hover rect {
  transform: translateY(-5px);
  filter: drop-shadow(0 6px 12px rgba(0, 0, 0, 0.4));
}

.rm-svg-node:hover text {
  transform: translateY(-5px);
}

.rm-timeline {
  position: relative;
  margin: 48px 0;
  padding-left: 32px;
}

.rm-timeline::before {
  content: '';
  position: absolute;
  left: 8px;
  top: 10px;
  bottom: 10px;
  width: 2px;
  background: linear-gradient(to bottom, #8b5cf6 0%, #10b981 25%, #3b82f6 50%, #ec4899 75%, #f59e0b 100%);
  border-radius: 99px;
}

.rm-stage {
  position: relative;
  margin-bottom: 56px;
}

.rm-stage:last-child {
  margin-bottom: 0;
}

.rm-stage-dot {
  position: absolute;
  left: -32px;
  top: 6px;
  width: 18px;
  height: 18px;
  border-radius: 50%;
  background: var(--stage-color, #8b5cf6);
  border: 4px solid var(--bg);
  box-shadow: 0 0 10px var(--stage-color, #8b5cf6);
  z-index: 2;
  transition: transform 0.2s ease;
}

.rm-stage:hover .rm-stage-dot {
  transform: scale(1.2);
}

.rm-stage-header {
  display: flex;
  flex-direction: column;
  gap: 4px;
  margin-bottom: 20px;
}

.rm-stage-num {
  font-family: var(--font-mono);
  font-size: 0.8rem;
  font-weight: 700;
  text-transform: uppercase;
  color: var(--stage-color, #8b5cf6);
  letter-spacing: 0.1em;
}

.rm-stage-title {
  font-size: 1.45rem;
  font-weight: 800;
  color: var(--text-primary);
  margin: 0 !important;
}

.rm-stage-desc {
  font-size: 0.95rem;
  color: var(--muted2);
  line-height: 1.6;
  margin-top: 8px;
  margin-bottom: 24px;
}

.rm-tech-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
  gap: 16px;
  margin-bottom: 24px;
}

.rm-tech-card {
  background: var(--surface);
  border: 1.5px solid var(--border);
  border-radius: var(--radius);
  padding: 16px;
  display: flex;
  flex-direction: column;
  gap: 8px;
  transition: all 0.3s ease;
  position: relative;
  overflow: hidden;
}

.rm-tech-card::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  width: 4px;
  height: 100%;
  background: var(--stage-color, #8b5cf6);
  opacity: 0.7;
}

.rm-tech-card:hover {
  border-color: var(--stage-color, #8b5cf6);
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
}

[data-theme='dark'] .rm-tech-card:hover {
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.4);
}

.rm-tech-name {
  font-size: 1rem;
  font-weight: 700;
  color: var(--text-primary);
}

.rm-tech-category {
  font-family: var(--font-mono);
  font-size: 0.7rem;
  font-weight: 600;
  color: var(--stage-color, #8b5cf6);
  text-transform: uppercase;
  letter-spacing: 0.05em;
  background: rgba(139, 92, 246, 0.1);
  padding: 2px 6px;
  border-radius: 4px;
  width: fit-content;
}

.rm-stage--frontend .rm-tech-category { background: rgba(139, 92, 246, 0.1); color: #8b5cf6; }
.rm-stage--backend .rm-tech-category { background: rgba(16, 185, 129, 0.1); color: #10b981; }
.rm-stage--database .rm-tech-category { background: rgba(59, 130, 246, 0.1); color: #3b82f6; }
.rm-stage--ai .rm-tech-category { background: rgba(236, 72, 153, 0.1); color: #ec4899; }
.rm-stage--devops .rm-tech-category { background: rgba(245, 158, 11, 0.1); color: #f59e0b; }

.rm-tech-desc {
  font-size: 0.8rem;
  color: var(--muted2);
  line-height: 1.5;
  margin: 0;
}

.rm-tip-box {
  background: rgba(139, 92, 246, 0.03);
  border: 1.5px dashed rgba(139, 92, 246, 0.25);
  border-radius: var(--radius);
  padding: 20px;
  margin: 28px 0;
}

.rm-stage--frontend .rm-tip-box { border-color: rgba(139, 92, 246, 0.25); background: rgba(139, 92, 246, 0.02); }
.rm-stage--backend .rm-tip-box { border-color: rgba(16, 185, 129, 0.25); background: rgba(16, 185, 129, 0.02); }
.rm-stage--database .rm-tip-box { border-color: rgba(59, 130, 246, 0.25); background: rgba(59, 130, 246, 0.02); }
.rm-stage--ai .rm-tip-box { border-color: rgba(236, 72, 153, 0.25); background: rgba(236, 72, 153, 0.02); }
.rm-stage--devops .rm-tip-box { border-color: rgba(245, 158, 11, 0.25); background: rgba(245, 158, 11, 0.02); }

.rm-tip-title {
  font-weight: 700;
  font-size: 0.85rem;
  color: var(--stage-color, #8b5cf6);
  margin-bottom: 6px;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  display: flex;
  align-items: center;
  gap: 6px;
}

.rm-tip-box p {
  margin: 0 !important;
  font-size: 0.9rem !important;
  line-height: 1.65 !important;
  color: var(--text-secondary);
}

.rm-stack-highlight {
  display: flex;
  align-items: center;
  gap: 12px;
  background: var(--bg2);
  border: 1.5px solid var(--border2);
  border-radius: var(--radius);
  padding: 12px 18px;
  margin-top: 20px;
}

.rm-stack-title {
  font-weight: 700;
  font-size: 0.85rem;
  text-transform: uppercase;
  color: var(--text-primary);
  letter-spacing: 0.05em;
  min-width: 90px;
}

.rm-stack-items {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.rm-stack-badge {
  font-family: var(--font-mono);
  font-size: 0.72rem;
  font-weight: 600;
  background: var(--surface);
  border: 1px solid var(--border);
  padding: 2px 8px;
  border-radius: 4px;
  color: var(--text-secondary);
}

.rm-stage--frontend { --stage-color: #8b5cf6; }
.rm-stage--backend { --stage-color: #10b981; }
.rm-stage--database { --stage-color: #3b82f6; }
.rm-stage--ai { --stage-color: #ec4899; }
.rm-stage--devops { --stage-color: #f59e0b; }

@media (max-width: 768px) {
  .rm-tech-grid {
    grid-template-columns: 1fr;
  }
  .rm-stack-highlight {
    flex-direction: column;
    align-items: flex-start;
    gap: 8px;
  }
}
</style>

<div class="roadmap-container">
  <p class="roadmap-header-desc">
    In 2026, being a web developer is no longer just about rendering elements on a screen or processing API queries. With the rapid evolution of large language models, agentic systems, and cloud architectures, the role has expanded. A modern developer must write secure, type-safe full-stack systems while seamlessly integrating AI services, context retrieval mechanisms (RAG), and model protocols.
  </p>
  <p class="roadmap-header-desc">
    This curated roadmap outlines the essential skills, frameworks, databases, and deployment platforms you need to master. Whether you are building solo projects or engineering enterprise architectures, this timeline maps out the ultimate developer journey.
  </p>

  <!-- Flowchart Diagram -->
  <div class="rm-diagram-container">
    <div class="rm-diagram-title">Roadmap Overview: The 5-Stage Path</div>
    <svg viewBox="0 0 960 120" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg" class="rm-svg-flow">
      <defs>
        <linearGradient id="g-fe" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stop-color="#8b5cf6" />
          <stop offset="100%" stop-color="#a855f7" />
        </linearGradient>
        <linearGradient id="g-be" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stop-color="#10b981" />
          <stop offset="100%" stop-color="#059669" />
        </linearGradient>
        <linearGradient id="g-db" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stop-color="#3b82f6" />
          <stop offset="100%" stop-color="#1d4ed8" />
        </linearGradient>
        <linearGradient id="g-ai" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stop-color="#ec4899" />
          <stop offset="100%" stop-color="#be185d" />
        </linearGradient>
        <linearGradient id="g-de" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stop-color="#f59e0b" />
          <stop offset="100%" stop-color="#b45309" />
        </linearGradient>
        
        <linearGradient id="c-fe-be" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stop-color="#a855f7" />
          <stop offset="100%" stop-color="#10b981" />
        </linearGradient>
        <linearGradient id="c-be-db" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stop-color="#059669" />
          <stop offset="100%" stop-color="#3b82f6" />
        </linearGradient>
        <linearGradient id="c-db-ai" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stop-color="#1d4ed8" />
          <stop offset="100%" stop-color="#ec4899" />
        </linearGradient>
        <linearGradient id="c-ai-de" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stop-color="#be185d" />
          <stop offset="100%" stop-color="#f59e0b" />
        </linearGradient>
        
        <filter id="node-shadow" x="-10%" y="-10%" width="120%" height="130%">
          <feDropShadow dx="0" dy="4" stdDeviation="5" flood-color="#000000" flood-opacity="0.3" />
        </filter>
      </defs>
      
      <!-- Connectors with arrows -->
      <path d="M150 60 H210" stroke="url(#c-fe-be)" stroke-width="4" stroke-linecap="round" />
      <polygon points="212,60 204,55 204,65" fill="#10b981" />

      <path d="M350 60 H410" stroke="url(#c-be-db)" stroke-width="4" stroke-linecap="round" />
      <polygon points="412,60 404,55 404,65" fill="#3b82f6" />

      <path d="M550 60 H610" stroke="url(#c-db-ai)" stroke-width="4" stroke-linecap="round" />
      <polygon points="612,60 604,55 604,65" fill="#ec4899" />

      <path d="M750 60 H810" stroke="url(#c-ai-de)" stroke-width="4" stroke-linecap="round" />
      <polygon points="812,60 804,55 804,65" fill="#f59e0b" />

      <!-- Stage 1 -->
      <g class="rm-svg-node" transform="translate(10, 15)">
        <rect width="140" height="90" rx="12" fill="url(#g-fe)" filter="url(#node-shadow)" />
        <text x="70" y="32" fill="#ffffff" font-family="var(--font-sans)" font-size="10" font-weight="700" letter-spacing="0.1em" opacity="0.8" text-anchor="middle">STAGE 1</text>
        <text x="70" y="52" fill="#ffffff" font-family="var(--font-sans)" font-size="13" font-weight="800" text-anchor="middle">Frontend &amp; UI</text>
        <text x="70" y="70" fill="#ffffff" font-family="var(--font-sans)" font-size="9" font-weight="500" opacity="0.8" text-anchor="middle">React &amp; Tailwind</text>
      </g>

      <!-- Stage 2 -->
      <g class="rm-svg-node" transform="translate(210, 15)">
        <rect width="140" height="90" rx="12" fill="url(#g-be)" filter="url(#node-shadow)" />
        <text x="70" y="32" fill="#ffffff" font-family="var(--font-sans)" font-size="10" font-weight="700" letter-spacing="0.1em" opacity="0.8" text-anchor="middle">STAGE 2</text>
        <text x="70" y="52" fill="#ffffff" font-family="var(--font-sans)" font-size="13" font-weight="800" text-anchor="middle">Backend Core</text>
        <text x="70" y="70" fill="#ffffff" font-family="var(--font-sans)" font-size="9" font-weight="500" opacity="0.8" text-anchor="middle">Node, Python, Go</text>
      </g>

      <!-- Stage 3 -->
      <g class="rm-svg-node" transform="translate(410, 15)">
        <rect width="140" height="90" rx="12" fill="url(#g-db)" filter="url(#node-shadow)" />
        <text x="70" y="32" fill="#ffffff" font-family="var(--font-sans)" font-size="10" font-weight="700" letter-spacing="0.1em" opacity="0.8" text-anchor="middle">STAGE 3</text>
        <text x="70" y="52" fill="#ffffff" font-family="var(--font-sans)" font-size="13" font-weight="800" text-anchor="middle">Databases</text>
        <text x="70" y="70" fill="#ffffff" font-family="var(--font-sans)" font-size="9" font-weight="500" opacity="0.8" text-anchor="middle">SQL, NoSQL, Cache</text>
      </g>

      <!-- Stage 4 -->
      <g class="rm-svg-node" transform="translate(610, 15)">
        <rect width="140" height="90" rx="12" fill="url(#g-ai)" filter="url(#node-shadow)" />
        <text x="70" y="32" fill="#ffffff" font-family="var(--font-sans)" font-size="10" font-weight="700" letter-spacing="0.1em" opacity="0.8" text-anchor="middle">STAGE 4</text>
        <text x="70" y="52" fill="#ffffff" font-family="var(--font-sans)" font-size="13" font-weight="800" text-anchor="middle">AI &amp; Agents</text>
        <text x="70" y="70" fill="#ffffff" font-family="var(--font-sans)" font-size="9" font-weight="500" opacity="0.8" text-anchor="middle">APIs, RAG &amp; MCP</text>
      </g>

      <!-- Stage 5 -->
      <g class="rm-svg-node" transform="translate(810, 15)">
        <rect width="140" height="90" rx="12" fill="url(#g-de)" filter="url(#node-shadow)" />
        <text x="70" y="32" fill="#ffffff" font-family="var(--font-sans)" font-size="10" font-weight="700" letter-spacing="0.1em" opacity="0.8" text-anchor="middle">STAGE 5</text>
        <text x="70" y="52" fill="#ffffff" font-family="var(--font-sans)" font-size="13" font-weight="800" text-anchor="middle">DevOps &amp; Deploy</text>
        <text x="70" y="70" fill="#ffffff" font-family="var(--font-sans)" font-size="9" font-weight="500" opacity="0.8" text-anchor="middle">Docker, Cloud &amp; CI/CD</text>
      </g>
    </svg>
  </div>

  <!-- Timeline Stages -->
  <div class="rm-timeline">

    <!-- STAGE 1: FRONTEND & UI -->
    <div class="rm-stage rm-stage--frontend">
      <div class="rm-stage-dot"></div>
      <div class="rm-stage-header">
        <span class="rm-stage-num">Stage 1</span>
        <h2 class="rm-stage-title">Frontend &amp; Responsive UI</h2>
      </div>
      <p class="rm-stage-desc">
        A stellar user experience is standard. Your client-side applications must be responsive, type-safe, optimized for rendering speeds, and structured to handle asynchronous data streams from AI and backend endpoints seamlessly.
      </p>
      
      <div class="rm-tech-grid">
        <div class="rm-tech-card">
          <span class="rm-tech-category">Core Languages</span>
          <span class="rm-tech-name">HTML, CSS, JS, TS</span>
          <p class="rm-tech-desc">The bedrock. TypeScript is highly recommended to catch interface and contract errors during compile time.</p>
        </div>
        <div class="rm-tech-card">
          <span class="rm-tech-category">Framework</span>
          <span class="rm-tech-name">React</span>
          <p class="rm-tech-desc">The industry standard. Leverage hooks, component models, server components (Next.js), and optimized virtual DOM updates.</p>
        </div>
        <div class="rm-tech-card">
          <span class="rm-tech-category">Styling &amp; Design</span>
          <span class="rm-tech-name">Tailwind CSS &amp; Shadcn UI</span>
          <p class="rm-tech-desc">Utility-first styling paired with accessible, customizable, copy-paste headless primitives built on Radix UI.</p>
        </div>
        <div class="rm-tech-card">
          <span class="rm-tech-category">State Management</span>
          <span class="rm-tech-name">Zustand</span>
          <p class="rm-tech-desc">A minimal, fast, and scalable bear-bones state management tool. Solves prop-drilling without boilerplate.</p>
        </div>
        <div class="rm-tech-card">
          <span class="rm-tech-category">Data Fetching</span>
          <span class="rm-tech-name">TanStack Query</span>
          <p class="rm-tech-desc">Handles server state. Features automatic caching, background refetching, pagination, and optimistic updates.</p>
        </div>
        <div class="rm-tech-card">
          <span class="rm-tech-category">Validation</span>
          <span class="rm-tech-name">Zod</span>
          <p class="rm-tech-desc">TypeScript-first schema declaration and validation. Ensures incoming API responses match client expectations.</p>
        </div>
      </div>

      <div class="rm-tip-box">
        <div class="rm-tip-title">
          <span>💡</span> UI Architecture Tip
        </div>
        <p>
          Always validate user input on the frontend using Zod schemas to provide instantaneous UI feedback, but reuse the same schemas on the backend (using Next.js or sharing types) to guarantee complete data safety across your HTTP border.
        </p>
      </div>
    </div>

    <!-- STAGE 2: BACKEND & ENVIRONMENTS -->
    <div class="rm-stage rm-stage--backend">
      <div class="rm-stage-dot"></div>
      <div class="rm-stage-header">
        <span class="rm-stage-num">Stage 2</span>
        <h2 class="rm-stage-title">Backend Architecture &amp; Runtimes</h2>
      </div>
      <p class="rm-stage-desc">
        The backend acts as the orchestrator of your application logic, managing secure authentication, data flow, background jobs, and serving as the primary hub communicating with language models.
      </p>

      <div class="rm-tech-grid">
        <div class="rm-tech-card">
          <span class="rm-tech-category">Runtime/Env</span>
          <span class="rm-tech-name">Node.js</span>
          <p class="rm-tech-desc">The standard Javascript runtime. Widely used for full-stack applications with deep ecosystems (NPM).</p>
        </div>
        <div class="rm-tech-card">
          <span class="rm-tech-category">Languages</span>
          <span class="rm-tech-name">Python, Go, Rust</span>
          <p class="rm-tech-desc">Python for AI/Data; Go/Rust for high-concurrency microservices, extreme speeds, and strict type safety.</p>
        </div>
        <div class="rm-tech-card">
          <span class="rm-tech-category">Node Frameworks</span>
          <span class="rm-tech-name">Express &amp; Fastify</span>
          <p class="rm-tech-desc">Express is the classic server toolkit; Fastify offers ultra-low overhead, native schema validations, and high throughput.</p>
        </div>
        <div class="rm-tech-card">
          <span class="rm-tech-category">Python Frameworks</span>
          <span class="rm-tech-name">Django &amp; Flask</span>
          <p class="rm-tech-desc">Django is batteries-included (ORM, Admin, Auth); Flask is micro-sized, allowing full configuration control.</p>
        </div>
        <div class="rm-tech-card">
          <span class="rm-tech-category">Full Stacks</span>
          <span class="rm-tech-name">PERN &amp; MERN</span>
          <p class="rm-tech-desc">Complete project bundles: PostgreSQL/MongoDB, Express, React, Node.js. Great patterns for rapid application builds.</p>
        </div>
      </div>

      <div class="rm-tip-box">
        <div class="rm-tip-title">
          <span>💡</span> Backend Framework Decision
        </div>
        <p>
          For normal projects, stick to Node.js/Express or Next.js API routes. If you are integrating intensive LLM pipelines, prompt parsing, or machine learning libraries, spin up a secondary FastAPI (Python) service to access the rich Python data ecosystem.
        </p>
      </div>
    </div>

    <!-- STAGE 3: DATABASES & STORAGE -->
    <div class="rm-stage rm-stage--database">
      <div class="rm-stage-dot"></div>
      <div class="rm-stage-header">
        <span class="rm-stage-num">Stage 3</span>
        <h2 class="rm-stage-title">Databases &amp; Storage Strategy</h2>
      </div>
      <p class="rm-stage-desc">
        A web application is only as resilient as its storage layer. A modern developer must combine transactional SQL, flexible NoSQL document storage, fast caching, and specialized vector indexing for AI context.
      </p>

      <div class="rm-tech-grid">
        <div class="rm-tech-card">
          <span class="rm-tech-category">SQL (Relational)</span>
          <span class="rm-tech-name">PostgreSQL &amp; SQLite</span>
          <p class="rm-tech-desc">Postgres is the gold standard for relational data. SQLite is perfect for lightweight, on-device mobile applications.</p>
        </div>
        <div class="rm-tech-card">
          <span class="rm-tech-category">NoSQL (Documents)</span>
          <span class="rm-tech-name">MongoDB</span>
          <p class="rm-tech-desc">Document-based storage. Excellent for unstructured logging, dynamic forms, or JSON records that change frequently.</p>
        </div>
        <div class="rm-tech-card">
          <span class="rm-tech-category">Cache &amp; Speed</span>
          <span class="rm-tech-name">Redis</span>
          <p class="rm-tech-desc">In-memory database. Ideal for session stores, rate limiters, pub/sub queues, and database caching layers.</p>
        </div>
        <div class="rm-tech-card">
          <span class="rm-tech-category">AI Vector Databases</span>
          <span class="rm-tech-name">Vector DBs (pgvector)</span>
          <p class="rm-tech-desc">Stores mathematical representations of text (embeddings) for fast similarity searches. Essential for RAG search engines.</p>
        </div>
        <div class="rm-tech-card">
          <span class="rm-tech-category">Graph Databases</span>
          <span class="rm-tech-name">Graph DBs (Neo4j)</span>
          <p class="rm-tech-desc">Maps nodes and complex relationships directly. Powering GraphRAG architectures for deep reasoning AI queries.</p>
        </div>
      </div>
    </div>

    <!-- System Architecture Diagram -->
    <div class="rm-diagram-container">
      <div class="rm-diagram-title">System Architecture: Full-Stack + AI Integration</div>
      <svg viewBox="0 0 740 380" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg" style="display: block;">
        <defs>
          <linearGradient id="b-client" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stop-color="#1e1b4b" />
            <stop offset="100%" stop-color="#0f172a" />
          </linearGradient>
          <linearGradient id="b-server" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stop-color="#064e3b" />
            <stop offset="100%" stop-color="#0f172a" />
          </linearGradient>
          <linearGradient id="b-storage" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stop-color="#1e3a8a" />
            <stop offset="100%" stop-color="#0f172a" />
          </linearGradient>
          <linearGradient id="b-ai" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stop-color="#581c87" />
            <stop offset="100%" stop-color="#0f172a" />
          </linearGradient>
        </defs>

        <rect width="740" height="380" rx="14" fill="#0b0f19" stroke="var(--border)" stroke-width="1.5" />
        
        <g stroke-width="2" fill="none">
          <!-- Client to Server -->
          <path d="M220 180 H300" stroke="#8b5cf6" stroke-dasharray="4,4" />
          <path d="M300 200 H220" stroke="#10b981" />
          <polygon points="302,180 294,175 294,185" fill="#8b5cf6" />
          <polygon points="218,200 226,195 226,205" fill="#10b981" />
          
          <!-- Server to DB -->
          <path d="M480 150 Q510 150 540 100" stroke="#3b82f6" />
          <polygon points="542,98 534,98 538,106" fill="#3b82f6" />
          
          <!-- Server to Cache -->
          <path d="M480 190 H540" stroke="#ef4444" />
          <polygon points="542,190 534,185 534,195" fill="#ef4444" />

          <!-- Server to Vector DB -->
          <path d="M480 230 Q510 230 540 280" stroke="#ec4899" />
          <polygon points="542,282 538,274 534,282" fill="#ec4899" />

          <!-- Server to AI/MCP -->
          <path d="M480 270 Q495 320 540 330" stroke="#a855f7" stroke-dasharray="3,3" />
          <polygon points="542,330 534,325 536,334" fill="#a855f7" />
        </g>

        <text x="260" y="168" fill="#8b5cf6" font-family="var(--font-mono)" font-size="8" font-weight="700" text-anchor="middle">HTTP/WS</text>
        <text x="260" y="218" fill="#10b981" font-family="var(--font-mono)" font-size="8" font-weight="700" text-anchor="middle">JSON/Events</text>
        <text x="510" y="123" fill="#3b82f6" font-family="var(--font-mono)" font-size="8" font-weight="600" text-anchor="middle">SQL/NoSQL</text>
        <text x="510" y="180" fill="#ef4444" font-family="var(--font-mono)" font-size="8" font-weight="600" text-anchor="middle">Key-Value</text>
        <text x="510" y="255" fill="#ec4899" font-family="var(--font-mono)" font-size="8" font-weight="600" text-anchor="middle">Embeddings</text>
        
        <!-- BLOCK 1: CLIENT -->
        <g transform="translate(40, 70)">
          <rect width="180" height="240" rx="10" fill="url(#b-client)" stroke="#8b5cf6" stroke-width="1.5" />
          <text x="90" y="28" fill="#8b5cf6" font-family="var(--font-sans)" font-size="12" font-weight="800" text-anchor="middle" letter-spacing="0.05em">CLIENT APP (React)</text>
          
          <g transform="translate(15, 45)">
            <rect width="150" height="40" rx="6" fill="#1e1b4b" stroke="#8b5cf6" stroke-width="1" opacity="0.6" />
            <text x="75" y="24" fill="#ffffff" font-family="var(--font-sans)" font-size="10" font-weight="700" text-anchor="middle">UI components (Shadcn)</text>
          </g>
          <g transform="translate(15, 100)">
            <rect width="150" height="40" rx="6" fill="#1e1b4b" stroke="#8b5cf6" stroke-width="1" opacity="0.6" />
            <text x="75" y="24" fill="#ffffff" font-family="var(--font-sans)" font-size="10" font-weight="700" text-anchor="middle">Zustand State Store</text>
          </g>
          <g transform="translate(15, 155)">
            <rect width="150" height="40" rx="6" fill="#1e1b4b" stroke="#8b5cf6" stroke-width="1" opacity="0.6" />
            <text x="75" y="24" fill="#ffffff" font-family="var(--font-sans)" font-size="10" font-weight="700" text-anchor="middle">TanStack Query Cache</text>
          </g>
          <g transform="translate(15, 210)">
            <rect width="150" height="20" rx="4" fill="#0f172a" stroke="#8b5cf6" stroke-width="0.5" />
            <text x="75" y="13" fill="#a7f3d0" font-family="var(--font-mono)" font-size="8" font-weight="600" text-anchor="middle">Zod validation schemas</text>
          </g>
        </g>

        <!-- BLOCK 2: SERVER -->
        <g transform="translate(300, 70)">
          <rect width="180" height="240" rx="10" fill="url(#b-server)" stroke="#10b981" stroke-width="1.5" />
          <text x="90" y="28" fill="#10b981" font-family="var(--font-sans)" font-size="12" font-weight="800" text-anchor="middle" letter-spacing="0.05em">BACKEND API</text>
          
          <g transform="translate(15, 45)">
            <rect width="150" height="45" rx="6" fill="#064e3b" stroke="#10b981" stroke-width="1" opacity="0.6" />
            <text x="75" y="20" fill="#ffffff" font-family="var(--font-sans)" font-size="10" font-weight="700" text-anchor="middle">Environments</text>
            <text x="75" y="34" fill="#a7f3d0" font-family="var(--font-mono)" font-size="8" font-weight="600" text-anchor="middle">Node.js | Python | Go | Rust</text>
          </g>
          <g transform="translate(15, 105)">
            <rect width="150" height="45" rx="6" fill="#064e3b" stroke="#10b981" stroke-width="1" opacity="0.6" />
            <text x="75" y="20" fill="#ffffff" font-family="var(--font-sans)" font-size="10" font-weight="700" text-anchor="middle">API Frameworks</text>
            <text x="75" y="34" fill="#a7f3d0" font-family="var(--font-mono)" font-size="8" font-weight="600" text-anchor="middle">Express / Fastify / Django</text>
          </g>
          <g transform="translate(15, 165)">
            <rect width="150" height="45" rx="6" fill="#064e3b" stroke="#10b981" stroke-width="1" opacity="0.6" />
            <text x="75" y="20" fill="#ffffff" font-family="var(--font-sans)" font-size="10" font-weight="700" text-anchor="middle">Stack Types</text>
            <text x="75" y="34" fill="#a7f3d0" font-family="var(--font-mono)" font-size="8" font-weight="600" text-anchor="middle">PERN / MERN Full-Stack</text>
          </g>
        </g>

        <!-- DATA & AI SERVICES -->
        <g transform="translate(540, 50)">
          <rect width="160" height="50" rx="8" fill="url(#b-storage)" stroke="#3b82f6" stroke-width="1.5" />
          <text x="80" y="22" fill="#ffffff" font-family="var(--font-sans)" font-size="10" font-weight="700" text-anchor="middle">SQL / Relational</text>
          <text x="80" y="36" fill="#93c5fd" font-family="var(--font-mono)" font-size="8" font-weight="600" text-anchor="middle">PostgreSQL / SQLite</text>
        </g>

        <g transform="translate(540, 110)">
          <rect width="160" height="50" rx="8" fill="url(#b-storage)" stroke="#3b82f6" stroke-width="1.5" opacity="0.8" />
          <text x="80" y="22" fill="#ffffff" font-family="var(--font-sans)" font-size="10" font-weight="700" text-anchor="middle">NoSQL &amp; Caching</text>
          <text x="80" y="36" fill="#93c5fd" font-family="var(--font-mono)" font-size="8" font-weight="600" text-anchor="middle">MongoDB / Redis</text>
        </g>

        <g transform="translate(540, 170)">
          <rect width="160" height="60" rx="8" fill="url(#b-ai)" stroke="#ec4899" stroke-width="1.5" />
          <text x="80" y="22" fill="#ffffff" font-family="var(--font-sans)" font-size="10" font-weight="700" text-anchor="middle">AI Storage (Vector/Graph)</text>
          <text x="80" y="36" fill="#fbcfe8" font-family="var(--font-sans)" font-size="8" font-weight="500" text-anchor="middle">Pinecone / pgvector</text>
          <text x="80" y="48" fill="#fbcfe8" font-family="var(--font-mono)" font-size="8" font-weight="600" text-anchor="middle">Stores embeddings &amp; RAG</text>
        </g>

        <g transform="translate(540, 245)">
          <rect width="160" height="85" rx="8" fill="url(#b-ai)" stroke="#a855f7" stroke-width="1.5" />
          <text x="80" y="20" fill="#ffffff" font-family="var(--font-sans)" font-size="10" font-weight="700" text-anchor="middle">AI Services &amp; SDKs</text>
          <text x="80" y="34" fill="#e9d5ff" font-family="var(--font-mono)" font-size="8" font-weight="600" text-anchor="middle">Gemini | OpenAI | Claude</text>
          <text x="80" y="48" fill="#e9d5ff" font-family="var(--font-mono)" font-size="8" font-weight="600" text-anchor="middle">Vercel AI SDK</text>
          <text x="80" y="62" fill="#f472b6" font-family="var(--font-sans)" font-size="8" font-weight="700" text-anchor="middle">RAG, AI Agents, MCP</text>
          <text x="80" y="74" fill="#e9d5ff" font-family="var(--font-mono)" font-size="7" font-weight="500" text-anchor="middle">Context Engineering</text>
        </g>
      </svg>
    </div>

    <!-- STAGE 4: AI INTEGRATION & DEVELOPER TOOLS -->
    <div class="rm-stage rm-stage--ai">
      <div class="rm-stage-dot"></div>
      <div class="rm-stage-header">
        <span class="rm-stage-num">Stage 4</span>
        <h2 class="rm-stage-title">AI Integration &amp; Cognitive Architecture</h2>
      </div>
      <p class="rm-stage-desc">
        AI is a core runtime layer. Learning how to query models is the baseline; designing full agentic workflows, parsing semantic context, engineering custom prompts, and implementing standard agentic connection protocols is the standard.
      </p>

      <div class="rm-tech-grid">
        <div class="rm-tech-card">
          <span class="rm-tech-category">Coding Tools</span>
          <span class="rm-tech-name">Cursor, Claude Code, v0</span>
          <p class="rm-tech-desc">AI-first code editors and generators. Speeds up development times, helps debug complex structures, and spins up UI mockups instantly.</p>
        </div>
        <div class="rm-tech-card">
          <span class="rm-tech-category">APIs &amp; SDKs</span>
          <span class="rm-tech-name">OpenAI API, Gemini, Vercel SDK</span>
          <p class="rm-tech-desc">Direct APIs to interact with foundational LLMs. Vercel AI SDK provides high-level unified React hooks for streaming responses.</p>
        </div>
        <div class="rm-tech-card">
          <span class="rm-tech-category">Data Context</span>
          <span class="rm-tech-name">RAG (Retrieval-Augmented)</span>
          <p class="rm-tech-desc">Ingesting domain documentation or files, embedding them, and inserting the relevant matching context directly into the prompt windows.</p>
        </div>
        <div class="rm-tech-card">
          <span class="rm-tech-category">Cognition Pattern</span>
          <span class="rm-tech-name">AI Agents &amp; Embeddings</span>
          <p class="rm-tech-desc">Constructing loops where models observe, plan, call tools, and verify outputs. Embeddings map words to high-dimensional semantic spaces.</p>
        </div>
        <div class="rm-tech-card">
          <span class="rm-tech-category">Engineering</span>
          <span class="rm-tech-name">Context &amp; Prompt Eng.</span>
          <p class="rm-tech-desc">Designing system messages, formatting system guidelines, and injecting optimal history so models return precise, structured JSON data.</p>
        </div>
        <div class="rm-tech-card">
          <span class="rm-tech-category">Protocols</span>
          <span class="rm-tech-name">Model Context Protocol (MCP)</span>
          <p class="rm-tech-desc">An open standard allowing LLMs to securely connect to external data sources, files, databases, and custom system tools.</p>
        </div>
      </div>

      <div class="rm-tip-box">
        <div class="rm-tip-title">
          <span>💡</span> AI Integration Tip
        </div>
        <p>
          Avoid writing ad-hoc prompt strings inside your backend routes. Move your system messages to dedicated configuration objects, structure the model response parameters to enforce JSON schemas (using tools like OpenAI Schema or Zod schemas in Vercel AI SDK), and use a prompt template manager to trace changes.
        </p>
      </div>
    </div>

    <!-- STAGE 5: DEPLOYMENT & DEVOPS -->
    <div class="rm-stage rm-stage--devops">
      <div class="rm-stage-dot"></div>
      <div class="rm-stage-header">
        <span class="rm-stage-num">Stage 5</span>
        <h2 class="rm-stage-title">Deployment, DevOps &amp; Cloud Infrastructure</h2>
      </div>
      <p class="rm-stage-desc">
        A project is only successful when it is accessible to users. Automation of code testing, staging previews, environment scaling, secure server environment loading, and cloud distribution ensures constant availability.
      </p>

      <div class="rm-tech-grid">
        <div class="rm-tech-card">
          <span class="rm-tech-category">Version Control</span>
          <span class="rm-tech-name">Git &amp; GitHub</span>
          <p class="rm-tech-desc">Distributed tracking. Master branching models (Gitflow, trunk-based), pull request reviews, and remote repository safety.</p>
        </div>
        <div class="rm-tech-card">
          <span class="rm-tech-category">Automation</span>
          <span class="rm-tech-name">GitHub Actions</span>
          <p class="rm-tech-desc">CI/CD automation pipelines. Run code formatting, execute unit test blocks, build test binaries, and deploy releases upon code push.</p>
        </div>
        <div class="rm-tech-card">
          <span class="rm-tech-category">Isolation</span>
          <span class="rm-tech-name">Docker</span>
          <p class="rm-tech-desc">Containerization. Bundle your backend environment, dependencies, environment values, and runtimes into a light image that runs anywhere.</p>
        </div>
        <div class="rm-tech-card">
          <span class="rm-tech-category">Frontend Hosting</span>
          <span class="rm-tech-name">Vercel</span>
          <p class="rm-tech-desc">The ultimate platform for frontend. Automatically spins up staging previews, serves globally optimized edge bundles, and scales dynamically.</p>
        </div>
        <div class="rm-tech-card">
          <span class="rm-tech-category">Backend Cloud</span>
          <span class="rm-tech-name">Railway &amp; Supabase</span>
          <p class="rm-tech-desc">Railway handles container deployments without complex setup. Supabase provides PostgreSQL, Auth, and Storage out of the box.</p>
        </div>
        <div class="rm-tech-card">
          <span class="rm-tech-category">Hyperscalers</span>
          <span class="rm-tech-name">AWS, GCP &amp; Azure</span>
          <p class="rm-tech-desc">For enterprise workloads. Setup virtual private clouds, load balancers, serverless runtimes (Lambda), and automated database scaling.</p>
        </div>
      </div>
    </div>

  </div>

  <div class="rm-tip-box" style="background: rgba(16, 185, 129, 0.05); border-color: rgba(16, 185, 129, 0.25); --stage-color: #10b981;">
    <div class="rm-tip-title" style="color: #10b981;">
      <span>🚀</span> Final Roadmap Recommendation
    </div>
    <p>
      Don't try to learn everything on this list simultaneously. Instead, take a vertical slice approach: build a simple project that utilizes one item from each stage. For example: a React app (Stage 1) talking to a Node.js server (Stage 2) using a SQLite database (Stage 3) querying the Gemini API (Stage 4) hosted on Railway (Stage 5). Once that works, swap pieces out or add complexity!
    </p>
  </div>
</div>
`
  },
  {
    id: 1,
    slug: 'how-i-built-a-telegram-bot',
    iconName: 'Bot',
    tag: 'Automation',
    tagColor: '#3b82f6',
    date: 'May 2026',
    isoDate: '2026-05-15',
    title: 'How I built a Telegram bot that saves me 3 hours a day',
    excerpt: 'The exact Python code and architecture behind my media-forwarding Telegram bot — including how to handle rate limits, media groups, and errors gracefully.',
    readTime: '6 min read',
    coming: false,
    author: {
      name: 'Ashwani Vishwakarma',
      role: 'Software Developer & Automation Specialist',
      url: 'https://ashwani.online',
    },
    content: `
      <h2>The Problem: Manual Media Curation is a Time Sink</h2>
      <p>As developers, we build automation so we don't have to do repetitive tasks. For months, I was manually downloading alerts, logs, and screenshots from various server monitoring dashboards, converting them, and posting them into specific Telegram channels for my clients and team. It took 2-3 hours of fragmented attention daily.</p>
      <p>I decided to automate this with a central Python-based forwarding daemon that integrates with the Telegram Bot API.</p>

      <h2>The Architecture: Queue-Based Forwarding</h2>
      <p>To avoid hitting Telegram's strict API rate limits (max 30 messages per second, and 20 messages per minute in groups), I built a small asynchronous worker queue using Python's <code>asyncio</code> and <code>python-telegram-bot</code>.</p>
      
      <pre><code>import asyncio
from telegram import Bot
from telegram.error import RetryAfter

class TelegramQueue:
    def __init__(self, token):
        self.bot = Bot(token=token)
        self.queue = asyncio.Queue()

    async def add_message(self, chat_id, text, media=None):
        await self.queue.put((chat_id, text, media))

    async def worker(self):
        while True:
            chat_id, text, media = await self.queue.get()
            try:
                if media:
                    await self.bot.send_photo(chat_id=chat_id, photo=media, caption=text)
                else:
                    await self.bot.send_message(chat_id=chat_id, text=text)
                await asyncio.sleep(0.1) # Safe spacing
            except RetryAfter as e:
                # Handle flood limits gracefully
                await asyncio.sleep(e.retry_after)
                await self.queue.put((chat_id, text, media))
            finally:
                self.queue.task_done()</code></pre>

      <h2>Handling Media Groups (Albums)</h2>
      <p>One major challenge was grouping multiple screenshots together. If you send images one-by-one, Telegram rings notification bells multiple times. The solution is to batch messages dynamically by listening for a short 0.5s window of silence, then sending them as an <code>input_media_group</code>.</p>

      <h2>The Results</h2>
      <p>Now, my monitoring servers simply hit a local FastAPI webhook, which puts the log file and screenshot in the queue. The bot handles the rest. Total daily maintenance time: <b>0 minutes</b>. I reclaimed 3 hours every day to focus on building new code features.</p>
    `
  },
  {
    id: 2,
    slug: 'qr-file-transfer-no-cables',
    iconName: 'QrCode',
    tag: 'Utility',
    tagColor: '#06b6d4',
    date: 'April 2026',
    isoDate: '2026-04-20',
    title: 'QR File Transfer: No cables, no accounts, just scan',
    excerpt: 'I built a local-network file transfer tool using QR codes. Here\'s how it works, why it\'s actually useful, and what I learned about WebSockets.',
    readTime: '4 min read',
    coming: false,
    author: {
      name: 'Ashwani Vishwakarma',
      role: 'Software Developer & Automation Specialist',
      url: 'https://ashwani.online',
    },
    content: `
      <h2>Why another file sharing tool?</h2>
      <p>I got tired of sending files to myself via email, Telegram, or Google Drive just to copy a script or APK from my desktop to my phone. AirDrop only works on Apple devices. I needed a zero-configuration, cross-platform solution that worked over the local network.</p>

      <h2>How it Works</h2>
      <p>The system utilizes three core steps:</p>
      <ol>
        <li>Start a local HTTP server on the computer.</li>
        <li>Auto-detect the computer's local network IP address (e.g., <code>192.168.1.15</code>).</li>
        <li>Generate a QR code in the terminal containing the server's URL.</li>
      </ol>
      <p>You scan the QR code with your phone, and it opens a simple, responsive web application where you can upload or download files instantly at local Wi-Fi speeds.</p>

      <h2>Auto-Detecting the Local IP in Node.js</h2>
      <p>Here is how the tool gets the active local interface IP address dynamically:</p>

      <pre><code>const os = require('os');

function getLocalIP() {
  const interfaces = os.networkInterfaces();
  for (const name of Object.keys(interfaces)) {
    for (const iface of interfaces[name]) {
      // Skip internal (loopback) and non-IPv4 addresses
      if (iface.family === 'IPv4' && !iface.internal) {
        return iface.address;
      }
    }
  }
  return 'localhost';
}

const localIP = getLocalIP();
console.log(\`Server running at: http://\${localIP}:8080\`);</code></pre>

      <h2>Adding WebSockets for Real-Time Progress</h2>
      <p>To show progress bars on both the sender and receiver screen, I integrated a basic WebSocket server. When a phone starts uploading a 100MB file, the Node.js server streams the chunks to disk and updates the desktop display in real time. It is secure, operates 100% offline, and is incredibly fast.</p>
    `
  },
  {
    id: 3,
    slug: 'building-vitta-nipun-typescript',
    iconName: 'Coins',
    tag: 'Project',
    tagColor: '#22c55e',
    date: 'May 2026',
    isoDate: '2026-05-02',
    title: 'Building Vitta Nipun: My first TypeScript project',
    excerpt: 'Why I switched from JavaScript to TypeScript mid-project, what broke, what got better, and whether I\'d do it again (yes).',
    readTime: '7 min read',
    coming: false,
    author: {
      name: 'Ashwani Vishwakarma',
      role: 'Software Developer & Automation Specialist',
      url: 'https://ashwani.online',
    },
    content: `
      <h2>The Genesis of Vitta Nipun</h2>
      <p>Vitta Nipun is a personal finance management app. It aggregates monthly transactions, categories budget limits, and forecasts savings. Initially, I started writing this in plain React and JavaScript. As the state object grew (tracking complex recurring invoices, currencies, and budgets), debugging became a nightmare. One minor typo in a key name would break the graph calculation silently.</p>

      <h2>The Switch to TypeScript</h2>
      <p>I paused development for two days to migrate the codebase to TypeScript. Here is the transaction interface that saved the project's stability:</p>

      <pre><code>export type TransactionCategory = 'Food' | 'Utilities' | 'Rent' | 'Salary' | 'Investments';

export interface Transaction {
  id: string;
  amount: number;
  type: 'income' | 'expense';
  category: TransactionCategory;
  date: string;
  description?: string;
  isRecurring: boolean;
}

export interface Budget {
  category: TransactionCategory;
  limit: number;
  spent: number;
}</code></pre>

      <h2>What Broke During Migration</h2>
      <p>Almost everything! I had to clean up dozens of implicit <code>any</code> types, especially in my custom hooks handling localStorage caches and charting data. But as soon as the compiler built with zero warnings, the app ran flawlessly. The IDE autocomplete meant I didn't have to look up the database structure ever again.</p>

      <h2>The Verdict</h2>
      <p>If you're building anything more complex than a static landing page, starting with TypeScript pays off in safety, efficiency, and confidence. I will never write complex state systems in vanilla JavaScript again.</p>
    `
  },
  {
    id: 4,
    slug: 'python-tricks-wizard',
    iconName: 'Code',
    tag: 'Tips',
    tagColor: '#a855f7',
    date: 'Coming soon',
    isoDate: '2026-06-01',
    title: 'Python tricks that make you look like a wizard',
    excerpt: 'List comprehensions, generators, context managers, decorators — the Python features that made me fall in love with the language.',
    readTime: '5 min read',
    coming: true,
    author: {
      name: 'Ashwani Vishwakarma',
      role: 'Software Developer & Automation Specialist',
      url: 'https://ashwani.online',
    },
    content: ''
  },
  {
    id: 5,
    slug: 'bca-grad-shipping-code',
    iconName: 'GraduationCap',
    tag: 'Life',
    tagColor: '#f59e0b',
    date: 'Coming soon',
    isoDate: '2026-06-15',
    title: 'Being a BCA grad who ships more than the curriculum ever taught',
    excerpt: 'The gap between what college teaches and what you actually need to build things — and how to close it without burning out.',
    readTime: '8 min read',
    coming: true,
    author: {
      name: 'Ashwani Vishwakarma',
      role: 'Software Developer & Automation Specialist',
      url: 'https://ashwani.online',
    },
    content: ''
  },
  {
    id: 6,
    slug: 'django-rest-framework-review',
    iconName: 'Server',
    tag: 'Django',
    tagColor: '#10b981',
    date: 'Coming soon',
    isoDate: '2026-07-01',
    title: 'Django REST Framework: A beginner\'s honest review',
    excerpt: 'I\'m learning DRF right now. Here\'s what confuses me, what clicks, and how I\'m structuring my learning to actually retain it.',
    readTime: '6 min read',
    coming: true,
    author: {
      name: 'Ashwani Vishwakarma',
      role: 'Software Developer & Automation Specialist',
      url: 'https://ashwani.online',
    },
    content: ''
  }
];
