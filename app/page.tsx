import { Configurator } from "./configurator";

const loop = [
  ["01", "Attempt", "Answer before hints. This is the baseline, not a test to pass."],
  ["02", "Feedback", "Keep one strength and one or two changes that matter most."],
  ["03", "Retry", "Produce only the smallest fresh response that proves the correction."],
  ["04", "Transfer", "Use the same skill with a new purpose, audience, or constraint."],
  ["05", "Retrieve", "Check it again later without carrying the answer forward."],
];

const memory = [
  ["Learner profile", "Stable goals, preferences, constraints"],
  ["Current state", "Priorities, due reviews, next focus"],
  ["Sessions", "The authoritative history of meaningful cycles"],
  ["Language patterns", "Repeated evidence, not one-off mistakes"],
  ["Practical skills", "Observable abilities across contexts"],
  ["Learning queue", "What to practise, why, and when"],
];

export default function Home() {
  return (
    <main>
      <header className="site-header shell">
        <a className="brand" href="#top" aria-label="English Learning OS home">
          <span className="brand-mark" aria-hidden="true">EL</span>
          <span>English Learning OS</span>
        </a>
        <nav aria-label="Primary navigation">
          <a href="#method">Method</a>
          <a href="#architecture">Architecture</a>
          <a href="#build">Build yours</a>
          <a className="nav-github" href="https://github.com/aartem1/english-learning-os">GitHub ↗</a>
        </nav>
      </header>

      <section className="hero shell" id="top">
        <div className="hero-copy">
          <p className="eyebrow"><span /> Open-source reference system</p>
          <h1>English practice that remembers what you <em>actually</em> learned.</h1>
          <p className="hero-lede">
            A practical blueprint for a personalised AI English tutor with persistent
            state, evidence-aware adaptation, and transparent memory in Notion.
          </p>
          <div className="hero-actions">
            <a className="button primary" href="#build">Generate your setup prompt</a>
            <a className="button secondary" href="https://github.com/aartem1/english-learning-os">Explore the repository</a>
          </div>
          <p className="hero-note">One prompt · no API key · generated locally in your browser</p>
        </div>

        <div className="hero-system" aria-label="How one learning cycle works">
          <div className="system-meta"><span>ONE LEARNING CYCLE</span><span>4 STEPS</span></div>
          <div className="system-flow">
            <div className="flow-step">
              <span>01</span>
              <div><strong>You try first</strong><small>The tutor sees what you can do without hints.</small></div>
            </div>
            <div className="flow-step">
              <span>02</span>
              <div><strong>The tutor helps briefly</strong><small>You get one useful correction, then try again.</small></div>
            </div>
            <div className="flow-step">
              <span>03</span>
              <div><strong>Useful evidence is saved</strong><small>Notion keeps the result, support used, and next priority.</small></div>
            </div>
            <div className="flow-step flow-result">
              <span>04</span>
              <div><strong>The next lesson starts smarter</strong><small>It reviews what is due instead of starting from zero.</small></div>
            </div>
          </div>
          <div className="system-status"><i /> Each session changes what happens next</div>
        </div>
      </section>

      <section className="problem-band">
        <div className="shell problem-grid">
          <p className="section-kicker">The failure mode</p>
          <h2>A helpful conversation is not yet a learning system.</h2>
          <div className="problem-list">
            <article><b>01</b><h3>Chat history is not reliable state</h3><p>Goals, weak points, and unfinished work disappear across conversations.</p></article>
            <article><b>02</b><h3>Immediate correction looks like mastery</h3><p>A good retry one minute later says little about independent recall next week.</p></article>
            <article><b>03</b><h3>Successful formats crowd out useful variety</h3><p>The tutor repeats what worked instead of testing the skill in a new context.</p></article>
          </div>
        </div>
      </section>

      <section className="section shell" id="method">
        <div className="section-heading">
          <p className="section-kicker">01 / The method</p>
          <h2>One small loop. Better evidence at every pass.</h2>
          <p>Each session protects the first attempt, limits correction, and asks for fresh production before any claim of progress.</p>
        </div>
        <div className="loop-grid">
          {loop.map(([number, title, copy]) => (
            <article key={number}>
              <span>{number}</span><h3>{title}</h3><p>{copy}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section shell evidence-section">
        <div className="section-heading compact">
          <p className="section-kicker">Evidence, not vibes</p>
          <h2>Three results that must not be collapsed.</h2>
        </div>
        <div className="evidence-grid">
          <article className="evidence-card initial"><span>INITIAL</span><strong>Before help</strong><p>The cleanest signal of current independent performance.</p><div className="meter"><i/><i/><i/><i/></div></article>
          <article className="evidence-card assisted"><span>ASSISTED</span><strong>After feedback</strong><p>Shows that the correction was understood — not retained.</p><div className="meter"><i/><i/><i/><i/></div></article>
          <article className="evidence-card delayed"><span>DELAYED</span><strong>Later, unaided</strong><p>Stronger evidence that learning survived a change of time or context.</p><div className="meter"><i/><i/><i/><i/></div></article>
        </div>
        <p className="evidence-rule"><span>Progression rule</span> Raise only one difficulty dimension after repeated comfortable independent attempts.</p>
      </section>

      <section className="architecture" id="architecture">
        <div className="shell architecture-grid">
          <div className="architecture-copy">
            <p className="section-kicker">02 / Architecture</p>
            <h2>Separate what is permanent, live, and historical.</h2>
            <p>The setup prompt is only an installer. It creates a runtime system where each layer has one job and a clear authority order.</p>
            <ol className="layer-list">
              <li><span>01</span><div><b>Project instructions</b><small>Always-on teaching and synchronisation rules</small></div></li>
              <li><span>02</span><div><b>Method source</b><small>Detailed mechanics, evidence rules, and schemas</small></div></li>
              <li><span>03</span><div><b>Current learning state</b><small>A short operational snapshot, never an archive</small></div></li>
              <li><span>04</span><div><b>Notion databases</b><small>Inspectable history and evidence between chats</small></div></li>
            </ol>
          </div>
          <div className="memory-panel">
            <div className="panel-head"><span>NOTION / EXTERNAL MEMORY</span><span>6 ENTITIES</span></div>
            {memory.map(([title, copy], index) => (
              <div className="memory-row" key={title}>
                <span>0{index + 1}</span><strong>{title}</strong><p>{copy}</p>
              </div>
            ))}
            <div className="panel-foot">Sessions remain the source of truth. Everything else is derived.</div>
          </div>
        </div>
      </section>

      <section className="section shell selection-section">
        <div className="section-heading compact">
          <p className="section-kicker">Task selection</p>
          <h2>The next lesson has an explainable reason.</h2>
        </div>
        <div className="priority-line" aria-label="Lesson selection priorities">
          {['Direct request','Unfinished attempt','Due review','Active queue','Recurring issue','Neglected skill'].map((item, i) => (
            <div key={item}><span>{String(i + 1).padStart(2,'0')}</span><b>{item}</b></div>
          ))}
        </div>
        <p className="selection-note">Topic changes alone do not create variety. The system also tracks task family, mechanic, learning strand, and communication channel.</p>
      </section>

      <section className="build-section" id="build">
        <div className="shell">
          <div className="section-heading build-heading">
            <p className="section-kicker">03 / Build yours</p>
            <h2>Generate the prompt that builds the system.</h2>
            <p>Choose what affects teaching, then paste one self-contained prompt into ChatGPT or Claude. With Notion connected, it creates and verifies the structure; without it, the same prompt produces a complete manual setup pack. Nothing leaves this page.</p>
          </div>
          <Configurator />
        </div>
      </section>

      <section className="section shell setup-section">
        <div className="section-heading compact">
          <p className="section-kicker">Setup path</p>
          <h2>From one prompt to a verified setup.</h2>
        </div>
        <div className="setup-grid">
          <article><span>01</span><h3>Generate</h3><p>Choose a platform, starting level, real-world goal, priority skills, and session shape.</p></article>
          <article><span>02</span><h3>Paste</h3><p>Open a fresh ChatGPT or Claude chat with Notion connected and paste the master prompt.</p></article>
          <article><span>03</span><h3>Confirm</h3><p>Select the Notion parent page and approve the exact structure before any write.</p></article>
          <article><span>04</span><h3>Finish</h3><p>Complete the short manual Project setup, run the verification prompt, then calibrate.</p></article>
        </div>
        <a className="text-link" href="https://github.com/aartem1/english-learning-os/blob/main/docs/setup-guide.md">Read the complete setup guide ↗</a>
      </section>

      <section className="limits">
        <div className="shell limits-grid">
          <div><p className="section-kicker">Limits & privacy</p><h2>Transparent by design. Still not magic.</h2></div>
          <ul>
            <li><b>Not a clinical or pedagogical claim.</b> This is an engineering reference, not proof of learning effectiveness.</li>
            <li><b>Text is not speech.</b> A transcript cannot reliably measure pronunciation, rhythm, stress, or full intelligibility.</li>
            <li><b>Models can make mistakes.</b> Keep the state inspectable and correct records when evidence is wrong.</li>
            <li><b>Store less.</b> Avoid sensitive details that do not change how future lessons should work.</li>
          </ul>
        </div>
      </section>

      <footer className="shell">
        <div className="brand"><span className="brand-mark">EL</span><span>English Learning OS</span></div>
        <p>Open-source reference implementation for ChatGPT or Claude Projects + Notion.</p>
        <a href="https://github.com/aartem1/english-learning-os">GitHub ↗</a>
      </footer>
    </main>
  );
}
