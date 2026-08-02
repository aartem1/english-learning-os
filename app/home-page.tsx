import { Configurator } from "./configurator";

export type Locale = "en" | "ru";

const copy = {
  en: {
    nav: ["Method", "Architecture", "Build yours"], home: "English Learning OS home",
    eyebrow: "Open-source reference system", title: <>English practice that remembers what you <em>actually</em> learned.</>,
    lede: "A practical blueprint for a personalised AI English tutor with persistent state, evidence-aware adaptation, and transparent memory in Notion.",
    actions: ["Generate your setup prompt", "Explore the repository"], note: "One prompt · no API key · generated locally in your browser",
    cycleMeta: ["ONE LEARNING CYCLE", "4 STEPS"], cycle: [
      ["You try first", "The tutor sees what you can do without hints."], ["The tutor helps briefly", "You get one useful correction, then try again."],
      ["Useful evidence is saved", "Notion keeps the result, support used, and next priority."], ["The next lesson starts smarter", "It reviews what is due instead of starting from zero."],
    ], cycleStatus: "Each session changes what happens next",
    failureKicker: "The failure mode", failureTitle: "A helpful conversation is not yet a learning system.", failure: [
      ["Chat history is not reliable state", "Goals, weak points, and unfinished work disappear across conversations."],
      ["Immediate correction looks like mastery", "A good retry one minute later says little about independent recall next week."],
      ["Successful formats crowd out useful variety", "The tutor repeats what worked instead of testing the skill in a new context."],
    ],
    methodKicker: "01 / The method", methodTitle: "One small loop. Better evidence at every pass.", methodIntro: "Each session protects the first attempt, limits correction, and asks for fresh production before any claim of progress.",
    loop: [["Attempt", "Answer before hints. This is the baseline, not a test to pass."], ["Feedback", "Keep one strength and one or two changes that matter most."], ["Retry", "Produce only the smallest fresh response that proves the correction."], ["Transfer", "Use the same skill with a new purpose, audience, or constraint."], ["Retrieve", "Check it again later without carrying the answer forward."]],
    evidenceKicker: "Evidence, not vibes", evidenceTitle: "Three results that must not be collapsed.", evidence: [["INITIAL", "Before help", "The cleanest signal of current independent performance."], ["ASSISTED", "After feedback", "Shows that the correction was understood — not retained."], ["DELAYED", "Later, unaided", "Stronger evidence that learning survived a change of time or context."]], evidenceRule: ["Progression rule", "Raise only one difficulty dimension after repeated comfortable independent attempts."],
    architectureKicker: "02 / Architecture", architectureTitle: "Separate what is permanent, live, and historical.", architectureIntro: "The setup prompt is only an installer. It creates a runtime system where each layer has one job and a clear authority order.",
    layers: [["Project instructions", "Always-on teaching and synchronisation rules"], ["Method source", "Detailed mechanics, evidence rules, and schemas"], ["Current learning state", "A short operational snapshot, never an archive"], ["Notion databases", "Inspectable history and evidence between chats"]],
    memoryMeta: ["NOTION / EXTERNAL MEMORY", "6 ENTITIES"], memory: [["Learner profile", "Stable goals, preferences, constraints"], ["Current state", "Priorities, due reviews, next focus"], ["Sessions", "The authoritative history of meaningful cycles"], ["Language patterns", "Repeated evidence, not one-off mistakes"], ["Practical skills", "Observable abilities across contexts"], ["Learning queue", "What to practise, why, and when"]], memoryFoot: "Sessions remain the source of truth. Everything else is derived.",
    taskKicker: "Task selection", taskTitle: "The next lesson has an explainable reason.", priorities: ["Direct request", "Unfinished attempt", "Due review", "Active queue", "Recurring issue", "Neglected skill"], taskNote: "Topic changes alone do not create variety. The system also tracks task family, mechanic, learning strand, and communication channel.",
    buildKicker: "03 / Build yours", buildTitle: "Generate the prompt that builds the system.", buildIntro: "Choose what affects teaching, then paste one self-contained prompt into ChatGPT or Claude. With Notion connected, it creates and verifies the structure; without it, the same prompt produces a complete manual setup pack. Nothing leaves this page.",
    setupKicker: "Setup path", setupTitle: "From one prompt to a verified setup.", setup: [["Generate", "Choose a platform, starting level, real-world goal, priority skills, and session shape."], ["Paste", "Open a fresh ChatGPT or Claude chat with Notion connected and paste the master prompt."], ["Confirm", "Select the Notion parent page and approve the exact structure before any write."], ["Finish", "Complete the short manual Project setup, run the verification prompt, then calibrate."]], setupLink: "Read the complete setup guide ↗",
    limitsKicker: "Limits & privacy", limitsTitle: "Transparent by design. Still not magic.", limits: [["Not a clinical or pedagogical claim.", "This is an engineering reference, not proof of learning effectiveness."], ["Text is not speech.", "A transcript cannot reliably measure pronunciation, rhythm, stress, or full intelligibility."], ["Models can make mistakes.", "Keep the state inspectable and correct records when evidence is wrong."], ["Store less.", "Avoid sensitive details that do not change how future lessons should work."]], footer: "Open-source reference implementation for ChatGPT or Claude Projects + Notion.",
  },
  ru: {
    nav: ["Методика", "Архитектура", "Создать систему"], home: "Главная English Learning OS",
    eyebrow: "Открытая эталонная система", title: <>Практика английского, которая помнит, что вы <em>действительно</em> усвоили.</>,
    lede: "Практическая основа персонального AI-репетитора английского с постоянным состоянием, адаптацией по результатам и прозрачной памятью в Notion.",
    actions: ["Создать установочный промпт", "Открыть репозиторий"], note: "Один промпт · без API-ключа · создаётся локально в браузере",
    cycleMeta: ["ОДИН ЦИКЛ ОБУЧЕНИЯ", "4 ШАГА"], cycle: [
      ["Сначала отвечаете вы", "Репетитор видит, что вы умеете без подсказок."], ["Репетитор кратко помогает", "Вы получаете одно полезное исправление и пробуете снова."],
      ["Результат сохраняется", "Notion запоминает ответ, объём помощи и следующий приоритет."], ["Следующий урок начинается точнее", "Система повторяет то, что пора проверить, а не начинает с нуля."],
    ], cycleStatus: "Каждое занятие влияет на следующее",
    failureKicker: "Что обычно не работает", failureTitle: "Полезный разговор — ещё не система обучения.", failure: [
      ["История чата — ненадёжная память", "Цели, слабые места и незаконченные задания теряются между разговорами."],
      ["Быстрое исправление похоже на усвоение", "Хороший повтор через минуту почти ничего не говорит о самостоятельном ответе через неделю."],
      ["Удачный формат вытесняет разнообразие", "Репетитор повторяет знакомое задание вместо проверки навыка в новом контексте."],
    ],
    methodKicker: "01 / Методика", methodTitle: "Короткий цикл. На каждом шаге — более надёжные данные.", methodIntro: "Система сохраняет первую самостоятельную попытку, ограничивает объём исправлений и просит новый ответ до того, как считать навык освоенным.",
    loop: [["Попытка", "Ответьте без подсказок. Это исходная точка, а не экзамен."], ["Обратная связь", "Сохраните сильную сторону и одно-два самых важных исправления."], ["Повтор", "Дайте минимальный новый ответ, подтверждающий исправление."], ["Перенос", "Используйте тот же навык с другой целью, аудиторией или ограничением."], ["Проверка", "Вернитесь к навыку позже, не перенося готовый ответ."]],
    evidenceKicker: "Данные вместо ощущений", evidenceTitle: "Три результата, которые нельзя смешивать.", evidence: [["ИСХОДНЫЙ", "До помощи", "Самый чистый сигнал текущего самостоятельного уровня."], ["С ПОМОЩЬЮ", "После обратной связи", "Показывает, что исправление понято, но ещё не усвоено."], ["ОТЛОЖЕННЫЙ", "Позже, без помощи", "Более сильное подтверждение, что навык сохранился во времени или новом контексте."]], evidenceRule: ["Правило усложнения", "Повышайте только один параметр сложности после нескольких уверенных самостоятельных попыток."],
    architectureKicker: "02 / Архитектура", architectureTitle: "Разделяйте постоянные правила, текущее состояние и историю.", architectureIntro: "Установочный промпт нужен только для запуска. Он создаёт рабочую систему, где у каждого слоя одна задача и понятный приоритет.",
    layers: [["Инструкции проекта", "Постоянные правила обучения и синхронизации"], ["Описание методики", "Подробная механика, правила оценки и схемы данных"], ["Текущее состояние", "Короткий оперативный снимок, а не архив"], ["Базы Notion", "Проверяемая история занятий и результатов"]],
    memoryMeta: ["NOTION / ВНЕШНЯЯ ПАМЯТЬ", "6 СУЩНОСТЕЙ"], memory: [["Профиль ученика", "Стабильные цели, предпочтения и ограничения"], ["Текущее состояние", "Приоритеты, проверки и следующий фокус"], ["Занятия", "Главная история значимых учебных циклов"], ["Языковые паттерны", "Повторяющиеся признаки, а не разовые ошибки"], ["Практические навыки", "Наблюдаемые умения в разных контекстах"], ["Очередь обучения", "Что, зачем и когда практиковать"]], memoryFoot: "Занятия остаются источником истины. Остальные данные выводятся из них.",
    taskKicker: "Выбор задания", taskTitle: "У следующего занятия всегда есть понятная причина.", priorities: ["Прямой запрос", "Незаконченная попытка", "Плановая проверка", "Активная очередь", "Повторяющаяся проблема", "Забытый навык"], taskNote: "Смена темы сама по себе не создаёт разнообразия. Система также меняет тип задания, механику, учебное направление и канал общения.",
    buildKicker: "03 / Создайте свою систему", buildTitle: "Сгенерируйте промпт, который соберёт систему.", buildIntro: "Выберите параметры обучения и вставьте один самодостаточный промпт в ChatGPT или Claude. При подключённом Notion он создаст и проверит структуру; без подключения подготовит полный пакет для ручной настройки. Данные не покидают эту страницу.",
    setupKicker: "Порядок настройки", setupTitle: "От одного промпта до проверенной системы.", setup: [["Создайте", "Выберите платформу, примерный уровень, практическую цель, приоритетные навыки и формат занятий."], ["Вставьте", "Откройте новый чат ChatGPT или Claude с подключённым Notion и вставьте master prompt."], ["Подтвердите", "Выберите родительскую страницу Notion и подтвердите точную структуру до записи данных."], ["Завершите", "Выполните короткую ручную настройку проекта, запустите проверку и пройдите калибровку."]], setupLink: "Полная инструкция по настройке ↗",
    limitsKicker: "Ограничения и приватность", limitsTitle: "Прозрачная система, но не магия.", limits: [["Не доказательство эффективности.", "Это инженерная система, а не клинически или педагогически подтверждённая методика."], ["Текст — не речь.", "По расшифровке нельзя надёжно оценить произношение, ритм, ударение и общую понятность."], ["Модели ошибаются.", "Храните состояние в проверяемом виде и исправляйте записи, если вывод не подтверждён."], ["Храните меньше.", "Не сохраняйте чувствительные сведения, которые не меняют будущие занятия."]], footer: "Открытая эталонная реализация для проектов ChatGPT или Claude и Notion.",
  },
} as const;

export function HomePage({ locale }: { locale: Locale }) {
  const t = copy[locale];
  const ru = locale === "ru";
  const languagePath = ru ? "/" : "/ru";
  return <main lang={locale}>
    <header className="site-header shell">
      <a className="brand" href="#top" aria-label={t.home}><span className="brand-mark" aria-hidden="true">EL</span><span>English Learning OS</span></a>
      <nav aria-label={ru ? "Основная навигация" : "Primary navigation"}>
        <a href="#method">{t.nav[0]}</a><a href="#architecture">{t.nav[1]}</a><a href="#build">{t.nav[2]}</a>
        <a className="language-switch" href={languagePath} aria-label={ru ? "Switch to English" : "Переключить на русский"}>{ru ? "EN" : "RU"}</a>
        <a className="nav-github" href="https://github.com/aartem1/english-learning-os">GitHub ↗</a>
      </nav>
    </header>

    <section className="hero shell" id="top"><div className="hero-copy"><p className="eyebrow"><span /> {t.eyebrow}</p><h1>{t.title}</h1><p className="hero-lede">{t.lede}</p><div className="hero-actions"><a className="button primary" href="#build">{t.actions[0]}</a><a className="button secondary" href="https://github.com/aartem1/english-learning-os">{t.actions[1]}</a></div><p className="hero-note">{t.note}</p></div>
      <div className="hero-system" aria-label={ru ? "Как устроен один цикл обучения" : "How one learning cycle works"}><div className="system-meta"><span>{t.cycleMeta[0]}</span><span>{t.cycleMeta[1]}</span></div><div className="system-flow">{t.cycle.map(([title, body], i) => <div className={`flow-step ${i === 3 ? "flow-result" : ""}`} key={title}><span>0{i + 1}</span><div><strong>{title}</strong><small>{body}</small></div></div>)}</div><div className="system-status"><i /> {t.cycleStatus}</div></div>
    </section>

    <section className="problem-band"><div className="shell problem-grid"><p className="section-kicker">{t.failureKicker}</p><h2>{t.failureTitle}</h2><div className="problem-list">{t.failure.map(([title, body], i) => <article key={title}><b>0{i + 1}</b><h3>{title}</h3><p>{body}</p></article>)}</div></div></section>

    <section className="section shell" id="method"><div className="section-heading"><p className="section-kicker">{t.methodKicker}</p><h2>{t.methodTitle}</h2><p>{t.methodIntro}</p></div><div className="loop-grid">{t.loop.map(([title, body], i) => <article key={title}><span>0{i + 1}</span><h3>{title}</h3><p>{body}</p></article>)}</div></section>

    <section className="section shell evidence-section"><div className="section-heading compact"><p className="section-kicker">{t.evidenceKicker}</p><h2>{t.evidenceTitle}</h2></div><div className="evidence-grid">{t.evidence.map(([label, title, body], i) => <article className={`evidence-card ${["initial", "assisted", "delayed"][i]}`} key={label}><span>{label}</span><strong>{title}</strong><p>{body}</p><div className="meter"><i/><i/><i/><i/></div></article>)}</div><p className="evidence-rule"><span>{t.evidenceRule[0]}</span> {t.evidenceRule[1]}</p></section>

    <section className="architecture" id="architecture"><div className="shell architecture-grid"><div className="architecture-copy"><p className="section-kicker">{t.architectureKicker}</p><h2>{t.architectureTitle}</h2><p>{t.architectureIntro}</p><ol className="layer-list">{t.layers.map(([title, body], i) => <li key={title}><span>0{i + 1}</span><div><b>{title}</b><small>{body}</small></div></li>)}</ol></div><div className="memory-panel"><div className="panel-head"><span>{t.memoryMeta[0]}</span><span>{t.memoryMeta[1]}</span></div>{t.memory.map(([title, body], i) => <div className="memory-row" key={title}><span>0{i + 1}</span><strong>{title}</strong><p>{body}</p></div>)}<div className="panel-foot">{t.memoryFoot}</div></div></div></section>

    <section className="section shell selection-section"><div className="section-heading compact"><p className="section-kicker">{t.taskKicker}</p><h2>{t.taskTitle}</h2></div><div className="priority-line" aria-label={ru ? "Приоритеты выбора занятия" : "Lesson selection priorities"}>{t.priorities.map((item, i) => <div key={item}><span>{String(i + 1).padStart(2, "0")}</span><b>{item}</b></div>)}</div><p className="selection-note">{t.taskNote}</p></section>

    <section className="build-section" id="build"><div className="shell"><div className="section-heading build-heading"><p className="section-kicker">{t.buildKicker}</p><h2>{t.buildTitle}</h2><p>{t.buildIntro}</p></div><Configurator locale={locale} /></div></section>

    <section className="section shell setup-section"><div className="section-heading compact"><p className="section-kicker">{t.setupKicker}</p><h2>{t.setupTitle}</h2></div><div className="setup-grid">{t.setup.map(([title, body], i) => <article key={title}><span>0{i + 1}</span><h3>{title}</h3><p>{body}</p></article>)}</div><a className="text-link" href="https://github.com/aartem1/english-learning-os/blob/main/docs/setup-guide.md">{t.setupLink}</a></section>

    <section className="limits"><div className="shell limits-grid"><div><p className="section-kicker">{t.limitsKicker}</p><h2>{t.limitsTitle}</h2></div><ul>{t.limits.map(([title, body]) => <li key={title}><b>{title}</b> {body}</li>)}</ul></div></section>
    <footer className="shell"><div className="brand"><span className="brand-mark">EL</span><span>English Learning OS</span></div><p>{t.footer}</p><a href="https://github.com/aartem1/english-learning-os">GitHub ↗</a></footer>
  </main>;
}
