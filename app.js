/* Robo Web: автономный интерфейс без сторонних библиотек и API-запросов. */
const ROUTE_STEPS = [
  { id: "interests", title: "Интересы", intro: "Начни с того, что тебе самому интересно. Это поможет выбрать тему, которой захочется заниматься.", why: "Объясни, почему этот интерес важен именно тебе.", fields: [{ key: "interestsText", label: "Что тебе интересно?", placeholder: "Например: растения, игры, порядок на рабочем месте…" }, { key: "interestsWhy", label: "Почему это тебе интересно?", placeholder: "Что хочется узнать, изменить или попробовать?" }] },
  { id: "observation", title: "Наблюдение", intro: "Посмотри вокруг и найди ситуацию, которую хотелось бы улучшить.", why: "Запиши, кому и в какой ситуации может пригодиться твоя помощь.", fields: [{ key: "observationWho", label: "Кому может помочь проект?", placeholder: "Например: ученикам нашего класса" }, { key: "observationSituation", label: "В какой ситуации возникает затруднение?", placeholder: "Что происходит и где?" }, { key: "observationNotes", label: "Что ты заметил(а)?", placeholder: "Запиши наблюдения, примеры или ответы людей." }, { key: "observationWhy", label: "Почему ты решил(а), что это важно?", placeholder: "Как ты понял(а), что проблема действительно есть?" }] },
  { id: "problem", title: "Проблема", intro: "Сравни, что происходит сейчас, и что хотелось бы изменить.", why: "Поясни, на каких наблюдениях основана формулировка.", fields: [{ key: "problemNow", label: "Что происходит сейчас?", placeholder: "Опиши ситуацию без решения." }, { key: "problemDesired", label: "Как хотелось бы, чтобы было?", placeholder: "Что должно измениться?" }, { key: "problemStatement", label: "Сформулируй проблему", placeholder: "Например: детали конструктора хранятся вместе, поэтому нужные элементы трудно находить." }, { key: "problemWhy", label: "Почему выбрана именно эта проблема?", placeholder: "Кому она мешает и почему стоит над ней работать?" }] },
  { id: "analogs", title: "Аналоги", intro: "Посмотри, как похожую задачу уже решают. Чужие решения помогают понять, что стоит попробовать.", why: "Сравни достоинства и ограничения, а затем запиши собственный вывод.", fields: [{ key: "analogsConclusion", label: "Твой вывод после сравнения", placeholder: "Какой способ подходит лучше и что ты возьмёшь за основу?" }, { key: "analogsWhy", label: "Почему ты выбрал(а) такой вариант?", placeholder: "Объясни, какие особенности задачи повлияли на выбор." }] },
  { id: "capabilities", title: "Возможности", intro: "Проверь, сколько есть времени, какие материалы и навыки доступны и кто сможет помочь.", why: "Объясни, почему выбранный объём работы реалистичен.", fields: [{ key: "timeAvailable", label: "Сколько у тебя есть времени?", placeholder: "Например: 4 недели, по 2 занятия в неделю" }, { key: "skillsHave", label: "Что ты уже умеешь?", placeholder: "Какие навыки пригодятся? Чему надо научиться?" }, { key: "materialsHave", label: "Какие материалы и оборудование доступны?", placeholder: "Запиши то, что уже есть, и чего не хватает." }, { key: "helpAvailable", label: "К кому можно обратиться за помощью?", placeholder: "Например: к учителю, родителю, библиотекарю" }, { key: "realisticScope", label: "Какой объём работы ты точно успеешь?", placeholder: "Что будет готово к концу проекта?" }, { key: "riskAndAlternative", label: "Что может помешать и какой будет запасной план?", placeholder: "Например: если не получится напечатать деталь, сделаю макет из картона." }, { key: "capabilitiesWhy", label: "Почему этот план посильный?", placeholder: "Свяжи объём работы со временем и ресурсами." }] },
  { id: "concept", title: "Замысел", intro: "Выбери, что именно получится в конце: изделие, инструкция, программа, исследование или другой результат.", why: "Расскажи, почему такой продукт подходит к задаче.", fields: [{ key: "productName", label: "Как будет называться продукт?", placeholder: "Например: модульный органайзер" }, { key: "topic", label: "Тема проекта", placeholder: "Сформулируй короткое и понятное название." }, { key: "solutionFeatures", label: "Какие особенности будут у решения?", placeholder: "Что будет отличать твой продукт или исследование?" }, { key: "conceptWhy", label: "Почему ты выбрал(а) такой замысел?", placeholder: "Как продукт помогает решить проблему?" }] },
  { id: "goal", title: "Цель", intro: "Цель описывает итог, которого ты хочешь достичь. Критерии помогут проверить результат.", why: "Объясни, как поймёшь, что цель достигнута.", fields: [{ key: "goalText", label: "Цель проекта", placeholder: "К согласованной дате разработать… и проверить…" }, { key: "successCriteria", label: "По каким признакам поймёшь, что получилось?", placeholder: "Запиши наблюдаемые или измеримые признаки." }, { key: "checkConditions", label: "В каких условиях проверишь результат?", placeholder: "Что должно быть одинаковым или заранее подготовленным?" }, { key: "goalWhy", label: "Почему цель важна и достижима?", placeholder: "Свяжи её с проблемой и доступными возможностями." }] },
  { id: "plan", title: "План", intro: "Раздели проект на небольшие действия. После каждого шага будет понятнее, что делать дальше.", why: "Поясни, почему задачи и сроки подходят твоему проекту.", fields: [{ key: "nextAction", label: "Какой ближайший шаг?", placeholder: "Одно действие, с которого ты начнёшь." }, { key: "planWhy", label: "Что поможет придерживаться плана?", placeholder: "Как ты будешь отмечать выполненные шаги?" }] },
  { id: "making", title: "Выполнение проекта", intro: "Записывай ход работы по мере выполнения, чтобы не забыть важные решения и трудности.", why: "Покажи, что именно ты сделал(а), чему научился(ась) и кто помогал.", fields: [{ key: "makingNotes", label: "Что ты уже сделал(а)?", placeholder: "Коротко опиши текущий результат и то, что предстоит." }] },
  { id: "testing", title: "Проверка результата", intro: "Проверь продукт или ответ на исследовательский вопрос. Запиши условия, наблюдение и вывод.", why: "На защите важно объяснить, как получен результат, а не только показать его.", fields: [{ key: "testingNotes", label: "Что важно проверить в проекте?", placeholder: "Какие критерии или вопрос проверяются?" }] },
  { id: "result", title: "Итог проекта", intro: "Подведи итог честно: что получилось, что пришлось изменить и чему ты научился(ась).", why: "Отметь, достигнута ли цель и что ты можешь улучшить дальше.", fields: [{ key: "finalResultText", label: "Какой результат получился?", placeholder: "Опиши или назови готовый продукт, исследование или вывод." }, { key: "resultChanges", label: "Что изменилось по ходу работы?", placeholder: "Какие решения ты пересмотрел(а) после проверки?" }, { key: "resultReflection", label: "Чему ты научился(ась)?", placeholder: "Какие знания и умения пригодятся дальше?" }] },
  { id: "defense", title: "Подготовка к защите", intro: "Подготовь рассказ, проверь материалы и потренируй ответы на примерные вопросы.", why: "Ответы должны опираться на то, что ты действительно делал(а) и проверял(а).", fields: [{ key: "defenseDate", label: "Дата защиты", kind: "date", hint: "Сайт покажет дату в проекте и поможет не забыть о подготовке при следующем открытии." }] }
];

const DIRECTIONS = [
  { id: "hasIdea", icon: "💡", title: "У меня уже есть идея", text: "Подберём ситуации рядом с твоей задумкой." },
  { id: "dontKnow", icon: "🧭", title: "Пока не знаю", text: "Начнём с понятных задач из жизни и школы." },
  { id: "customProposal", icon: "✍️", title: "Хочу предложить своё", text: "Запиши собственную тему и двигайся по маршруту." },
  { id: "noEquipment", icon: "🧰", title: "Нет нужного оборудования", text: "Покажем проекты, которые можно выполнить из доступных материалов." }
];
const PRODUCT_LABELS = {
  organizer: "органайзер или место хранения", device: "устройство или механизм", instruction: "инструкция",
  model3D: "3D-модель или макет", program: "программа или алгоритм", research: "исследование",
  guide: "памятка", poster: "плакат или схема", game: "игра", other: "другой продукт"
};

const REVIEW_ITEMS = [
  ["problem", "Я могу объяснить, кому и в какой ситуации нужна помощь."],
  ["goal", "Моя цель описывает понятный результат."],
  ["sources", "Я записал(а), какими источниками пользовался(ась)."],
  ["process", "Я сохранил(а) записи о ходе работы."],
  ["check", "Я проверил(а) результат и записал(а) вывод."],
  ["document", "Моя письменная работа соответствует требованиям учителя."],
  ["slides", "В презентации есть план рассказа и материалы проекта."],
  ["rehearsal", "Я попробовал(а) рассказать о проекте вслух."]
];

const STORAGE_KEY = "robo.web.projects.v1";
const DB_NAME = "robo-web-local";
const DB_VERSION = 1;
let dbPromise;
const app = {
  projects: [], situations: [], guides: [],
  view: "home", activeId: null, stepIndex: 0, workspaceTab: "overview",
  search: "", areaFilter: "all", questionIndex: 0, toastTimer: null
};
const main = document.querySelector("#main");
const toast = document.querySelector("#toast");

function uid() {
  return globalThis.crypto?.randomUUID?.() || `p-${Date.now()}-${Math.random().toString(16).slice(2)}`;
}
function escapeHTML(value) {
  return String(value ?? "").replace(/[&<>"']/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;", "'": "&#39;" })[char]);
}
function emptyProject() {
  const project = {
    id: uid(), createdAt: new Date().toISOString(), updatedAt: new Date().toISOString(),
    draftTitle: "Новый проект", direction: null, ownIdea: "", missingEquipment: "",
    selectedSituationId: null, projectArea: "all", selectionReason: "", routeStep: 0, completedSteps: [],
    selectedInterestTags: [], interestsText: "", interestsWhy: "",
    observationWho: "", observationSituation: "", observationNotes: "", observationWhy: "",
    problemNow: "", problemDesired: "", problemStatement: "", problemWhy: "",
    analogs: [], analogsConclusion: "", analogsWhy: "",
    timeAvailable: "", skillsHave: "", materialsHave: "", helpAvailable: "", realisticScope: "", riskAndAlternative: "", capabilitiesWhy: "",
    productName: "", topic: "", solutionFeatures: "", conceptWhy: "",
    goalText: "", successCriteria: "", checkConditions: "", goalWhy: "",
    planItems: [], nextAction: "", planWhy: "", workLogs: [], makingNotes: "", trials: [], testingNotes: "",
    finalResultText: "", resultChanges: "", resultReflection: "", defenseDate: "", defenseAnswers: {},
    workspace: {
      authorName: "", className: "", schoolName: "", supervisorName: "", schoolYear: "",
      introductionText: "", theoryText: "", practicalText: "", conclusionText: "", sourcesText: "",
      documentFontName: "Times New Roman", documentFontSize: 14, documentHeadingSize: 16,
      documentLineSpacing: "1,5", documentAlignment: "По ширине", documentFirstLineIndent: "1,25 см",
      documentMargins: "Левое — 3 см; правое, верхнее и нижнее — 2 см",
      presentationSlides: [
        { id: "topic", title: "Тема проекта", notes: "", visualIdea: "Название и имя автора." },
        { id: "problem", title: "Проблема", notes: "", visualIdea: "Кому и в какой ситуации нужна помощь." },
        { id: "goal", title: "Цель и задачи", notes: "", visualIdea: "Коротко показать путь работы." },
        { id: "theory", title: "Что я узнал(а)", notes: "", visualIdea: "Главные факты и рассмотренные способы." },
        { id: "practice", title: "Как я работал(а)", notes: "", visualIdea: "Этапы, эскизы или фотографии." },
        { id: "result", title: "Результат и проверка", notes: "", visualIdea: "Продукт, таблица или результат исследования." },
        { id: "conclusion", title: "Выводы", notes: "", visualIdea: "Что получилось и что можно улучшить." }
      ]
    },
    review: {}
  };
  return project;
}

function openDatabase() {
  if (!("indexedDB" in window)) return Promise.reject(new Error("IndexedDB недоступна"));
  if (!dbPromise) dbPromise = new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, DB_VERSION);
    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains("projects")) db.createObjectStore("projects", { keyPath: "id" });
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error || new Error("Не удалось открыть хранилище"));
  });
  return dbPromise;
}
const repository = {
  async all() {
    try {
      const db = await openDatabase();
      const result = await new Promise((resolve, reject) => {
        const request = db.transaction("projects", "readonly").objectStore("projects").getAll();
        request.onsuccess = () => resolve(request.result || []);
        request.onerror = () => reject(request.error);
      });
      return result.sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
    } catch {
      try { return JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]"); } catch { return []; }
    }
  },
  async save(project) {
    project.updatedAt = new Date().toISOString();
    try {
      const db = await openDatabase();
      await new Promise((resolve, reject) => {
        const transaction = db.transaction("projects", "readwrite");
        transaction.objectStore("projects").put(project);
        transaction.oncomplete = resolve;
        transaction.onerror = () => reject(transaction.error);
        transaction.onabort = () => reject(transaction.error || new Error("Сохранение отменено"));
      });
    } catch {
      const all = await this.all();
      const index = all.findIndex(item => item.id === project.id);
      if (index >= 0) all[index] = project; else all.push(project);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(all));
    }
  },
  async remove(id) {
    try {
      const db = await openDatabase();
      await new Promise((resolve, reject) => {
        const transaction = db.transaction("projects", "readwrite");
        transaction.objectStore("projects").delete(id);
        transaction.oncomplete = resolve;
        transaction.onerror = () => reject(transaction.error);
      });
    } catch {
      const all = (await this.all()).filter(item => item.id !== id);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(all));
    }
  }
};

function activeProject() { return app.projects.find(project => project.id === app.activeId) || null; }
function getPath(object, path) { return path.split(".").reduce((value, key) => value?.[key], object) ?? ""; }
function setPath(object, path, value) {
  const keys = path.split(".");
  const last = keys.pop();
  const parent = keys.reduce((current, key) => current[key] ||= {}, object);
  parent[last] = value;
}
let saveTimer;
function scheduleSave() {
  const project = activeProject();
  if (!project) return;
  const saveLabel = document.querySelector("#save-label");
  if (saveLabel) saveLabel.textContent = "Сохраняю…";
  clearTimeout(saveTimer);
  saveTimer = setTimeout(async () => {
    try {
      await repository.save(project);
      const label = document.querySelector("#save-label");
      if (label) label.textContent = "Сохранено на этом устройстве";
    } catch {
      const label = document.querySelector("#save-label");
      if (label) label.textContent = "Не удалось сохранить — экспортируй копию";
    }
  }, 350);
}
function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(app.toastTimer);
  app.toastTimer = setTimeout(() => toast.classList.remove("show"), 2600);
}
function percent(project) { return Math.round((project.completedSteps.length / ROUTE_STEPS.length) * 100); }
function projectName(project) {
  return project.topic?.trim() || project.draftTitle?.trim() || "Новый проект";
}
function selectedSituation(project) { return app.situations.find(card => card.id === project?.selectedSituationId); }
function backNav(project) {
  return `<div class="top-nav"><button class="nav-button" data-action="home">← Мои проекты</button>${project ? `<button class="nav-button ${app.view === "route" ? "active" : ""}" data-action="route">Маршрут</button><button class="nav-button ${app.view === "workspace" ? "active" : ""}" data-action="workspace">Рабочее пространство</button>` : ""}<button class="nav-button ${app.view === "guide" ? "active" : ""}" data-action="guide">Памятки</button></div>`;
}
function fieldHTML(project, field) {
  const value = getPath(project, field.key);
  const label = `<span class="field-label">${escapeHTML(field.label)}${field.optional ? `<span class="optional">необязательно</span>` : ""}</span>`;
  const hint = field.hint ? `<span class="field-hint">${escapeHTML(field.hint)}</span>` : "";
  const full = field.full ? " full" : "";
  if (field.kind === "date") return `<label class="field${full}">${label}<input class="input" type="date" data-bind="${escapeHTML(field.key)}" value="${escapeHTML(value)}">${hint}</label>`;
  if (field.kind === "select") return `<label class="field${full}">${label}<select class="select" data-bind="${escapeHTML(field.key)}">${field.options.map(option => `<option value="${escapeHTML(option)}" ${String(value) === option ? "selected" : ""}>${escapeHTML(option)}</option>`).join("")}</select>${hint}</label>`;
  const rows = field.rows || 4;
  return `<label class="field${full}">${label}<textarea class="textarea" rows="${rows}" data-bind="${escapeHTML(field.key)}" placeholder="${escapeHTML(field.placeholder || "Запиши свой ответ своими словами")}">${escapeHTML(value)}</textarea>${hint}</label>`;
}
function recordList(project, collection, title, description, fields, addLabel, emptyText) {
  const records = project[collection] || [];
  return `<section class="content-card"><div class="section-heading" style="margin-top:0"><div><h2>${escapeHTML(title)}</h2><p>${escapeHTML(description)}</p></div><button class="button button-secondary button-small" data-action="add-record" data-collection="${collection}">＋ ${escapeHTML(addLabel)}</button></div>${records.length ? `<div class="record-list">${records.map((record, index) => `<article class="record-card"><div class="record-head"><strong>Запись ${index + 1}</strong><button class="remove-link" data-action="remove-record" data-collection="${collection}" data-record-id="${escapeHTML(record.id)}">Удалить</button></div><div class="field-grid">${fields.map(field => recordFieldHTML(collection, record, field)).join("")}</div></article>`).join("")}</div>` : `<p class="inline-muted">${escapeHTML(emptyText)}</p>`}</section>`;
}
function recordFieldHTML(collection, record, field) {
  const value = record[field.key] || "";
  const label = `<span class="field-label">${escapeHTML(field.label)}</span>`;
  if (field.kind === "date") return `<label class="field"><span class="field-label">${escapeHTML(field.label)}</span><input class="input" type="date" data-record-collection="${collection}" data-record-id="${escapeHTML(record.id)}" data-record-field="${field.key}" value="${escapeHTML(value)}"></label>`;
  if (field.kind === "text") return `<label class="field">${label}<input class="input" data-record-collection="${collection}" data-record-id="${escapeHTML(record.id)}" data-record-field="${field.key}" value="${escapeHTML(value)}" placeholder="${escapeHTML(field.placeholder || "")}"></label>`;
  if (field.kind === "checkbox") return `<label class="check-button ${record[field.key] ? "done" : ""}"><input type="checkbox" data-record-collection="${collection}" data-record-id="${escapeHTML(record.id)}" data-record-field="${field.key}" ${record[field.key] ? "checked" : ""}>${escapeHTML(field.label)}</label>`;
  return `<label class="field">${label}<textarea class="textarea compact" rows="2" data-record-collection="${collection}" data-record-id="${escapeHTML(record.id)}" data-record-field="${field.key}" placeholder="${escapeHTML(field.placeholder || "Запиши коротко")}">${escapeHTML(value)}</textarea></label>`;
}

function render() {
  const project = activeProject();
  let content = "";
  if (app.view === "home") content = renderHome();
  else if (app.view === "navigator") content = renderNavigator(project);
  else if (app.view === "situations") content = renderSituations(project);
  else if (app.view === "route") content = renderRoute(project);
  else if (app.view === "workspace") content = renderWorkspace(project);
  else if (app.view === "guide") content = renderGuide();
  else content = renderHome();
  main.innerHTML = `${backNav(project)}${content}`;
}

function renderHome() {
  const projects = app.projects;
  const hero = `<section class="hero"><div class="hero-copy"><span class="eyebrow">Проект начинается с интереса</span><h1>От первой идеи до уверенной защиты</h1><p>Понятный маршрут, полезные памятки и рабочее место проекта. Записи остаются в этом браузере.</p><button class="button button-primary" data-action="new-project">Начать проект <span aria-hidden="true">→</span></button></div><div class="hero-art" aria-hidden="true"><div class="hero-robot">🤖</div></div></section>`;
  const cards = projects.length ? `<div class="grid project-grid">${projects.map(project => {
    const pct = percent(project);
    const current = ROUTE_STEPS[project.routeStep] || ROUTE_STEPS[0];
    return `<article class="card project-card"><span class="eyebrow">${project.selectedSituationId ? "Выбрана ситуация" : "Черновик проекта"}</span><h3>${escapeHTML(projectName(project))}</h3><p>${escapeHTML(project.problemStatement || project.ownIdea || "Добавь идею и начни маршрут.")}</p><div class="progress-line" aria-label="Готовность маршрута ${pct}%"><span style="width:${pct}%"></span></div><div class="progress-caption"><span>${pct}% маршрута отмечено</span><span>${escapeHTML(current.title)}</span></div><div class="button-row"><button class="button button-primary button-small" data-action="open-project" data-id="${escapeHTML(project.id)}">Продолжить</button><button class="button button-quiet button-small" data-action="export-project" data-id="${escapeHTML(project.id)}">Скачать копию</button><button class="remove-link" data-action="delete-project" data-id="${escapeHTML(project.id)}" aria-label="Удалить проект">Удалить</button></div></article>`;
  }).join("")}</div>` : `<section class="card empty-card"><div class="empty-emoji">🧩</div><h2>Пока нет проектов</h2><p>Создай проект и пройди путь от интереса до результата и защиты. Для начала подойдут карточки ситуаций или собственная идея.</p><button class="button button-primary" data-action="new-project">Создать первый проект</button></section>`;
  return `${hero}<div class="notice mint" style="margin-top:16px"><strong>Как открыть Robo на iPhone</strong><p>Открой публичную ссылку в Safari, нажми «Поделиться» и выбери «На экран Домой». При первом открытии загрузи материалы, затем сайт сможет работать офлайн.</p></div><section class="section-heading"><div><h2>Мои проекты</h2><p>${projects.length ? `Сохранено проектов: ${projects.length}` : "Черновики будут видны только в этом браузере."}</p></div>${projects.length ? `<button class="button button-secondary button-small" data-action="new-project">＋ Новый проект</button>` : ""}</section>${cards}<section class="section-heading"><div><h2>Что внутри Robo</h2><p>Рабочие материалы для всего пути проекта</p></div></section><div class="grid tile-grid"><article class="card workspace-card"><span class="icon">🧭</span><h3>Маршрут из 12 шагов</h3><p>От интересов и проблемы — к созданию, проверке и защите.</p></article><article class="card workspace-card"><span class="icon">📚</span><h3>Памятки и примеры</h3><p>Теория, письменная работа, оформление, презентация и ответы.</p><button class="link-button" data-action="guide">Открыть памятки →</button></article><article class="card workspace-card"><span class="icon">🛡️</span><h3>Локальные записи</h3><p>Без аккаунта и сервера. Экспортируй проект в JSON для резервной копии.</p></article></div>`;
}

function renderNavigator(project) {
  if (!project) return renderHome();
  return `<section class="page-heading"><span class="eyebrow">Шаг 1 · выбор пути</span><h1>С чего начнём?</h1><p>Выбери вариант, который больше похож на твою ситуацию. Решение можно изменить позже.</p></section><div class="choice-grid">${DIRECTIONS.map(direction => `<button class="choice-card ${project.direction === direction.id ? "selected" : ""}" data-action="choose-direction" data-direction="${direction.id}"><span class="choice-icon">${direction.icon}</span><strong>${direction.title}</strong><span>${direction.text}</span></button>`).join("")}</div>${project.ownIdea ? `<div class="notice mint"><strong>Твоя идея</strong><p>${escapeHTML(project.ownIdea)}</p></div>` : ""}<div class="button-row"><button class="button button-secondary" data-action="workspace">Открыть рабочее пространство</button><span class="inline-muted">Можно вернуться и изменить направление в любой момент.</span></div>`;
}

function renderSituations(project) {
  if (!project) return renderHome();
  const direction = DIRECTIONS.find(item => item.id === project.direction);
  let cards = app.situations;
  if (project.direction === "noEquipment") cards = cards.filter(card => card.canDoWithoutSpecialEquipment);
  else if (project.direction && project.direction !== "customProposal") {
    const recommended = cards.filter(card => card.recommendedFor?.includes(project.direction));
    if (recommended.length) cards = recommended;
  }
  if (app.areaFilter !== "all") cards = cards.filter(card => card.area === app.areaFilter);
  const areaOptions = ["schoolLife", "nature", "helpingPeople", "technology", "digital", "creative", "research"];
  const areaTitles = { schoolLife: "Школа и повседневная жизнь", nature: "Природа и экология", helpingPeople: "Помощь людям", technology: "Техника и конструирование", digital: "Цифровые проекты", creative: "Творчество и дизайн", research: "Наблюдения и исследования" };
  const intro = project.direction === "customProposal" ? "Можно оставить карточки как подсказки или сразу продолжить со своей задумкой." : `Вот несколько отправных точек для варианта «${escapeHTML(direction?.title || "выбор темы") }». Карточки отличаются продуктом, сложностью и нужными материалами.`;
  const cardMarkup = cards.map(card => {
    const difficulty = card.difficulty === "easy" ? "easy" : card.difficulty === "hard" ? "hard" : "";
    const names = { easy: "Проще", medium: "Средне", hard: "Сложнее" };
    return `<article class="card situation-card" data-situation-card><div class="situation-meta"><span class="difficulty ${difficulty}">${names[card.difficulty] || "Можно выбрать"}</span>${card.canDoWithoutSpecialEquipment ? `<span class="tag">Без особого оборудования</span>` : ""}</div><h3>${escapeHTML(card.title)}</h3><p>${escapeHTML(card.situation)}</p><p class="inline-muted">${escapeHTML(card.whyItMatters || "")}</p><details class="card-details"><summary>Чем отличается эта ситуация?</summary><p>${escapeHTML(card.difficultyNote || "")}</p><strong>Возможный результат</strong><ul>${(card.productKinds || []).map(kind => `<li>${escapeHTML(PRODUCT_LABELS[kind] || kind)}</li>`).join("")}</ul><strong>Какие навыки пригодятся</strong><ul>${(card.skills || []).map(item => `<li>${escapeHTML(item)}</li>`).join("")}</ul><strong>Что понадобится</strong><ul>${(card.equipment || []).map(item => `<li>${escapeHTML(item)}</li>`).join("")}</ul><strong>Условия и ограничения</strong><ul>${(card.constraints || []).map(item => `<li>${escapeHTML(item)}</li>`).join("")}</ul><p>${escapeHTML(card.differencesHint || "")}</p></details><button class="button button-secondary button-small" data-action="select-situation" data-id="${escapeHTML(card.id)}">Выбрать эту ситуацию</button></article>`;
  }).join("");
  return `<section class="page-heading"><span class="eyebrow">Подбор направления</span><h1>Выбери отправную точку</h1><p>${intro}</p></section><div class="toolbar-row"><label class="search-field"><span class="field-label">Поиск по карточкам</span><input id="situation-search" class="input" type="search" placeholder="Например: природа, робот, порядок…" value="${escapeHTML(app.search)}"></label><label class="select-field"><span class="field-label">Тема</span><select id="area-filter" class="select"><option value="all">Все темы</option>${areaOptions.map(area => `<option value="${area}" ${app.areaFilter === area ? "selected" : ""}>${areaTitles[area]}</option>`).join("")}</select></label></div><div class="grid project-grid" id="situation-grid">${cardMarkup || `<div class="notice">По такому фильтру карточек не нашлось. Попробуй другую тему.</div>`}</div><section class="card content-card" style="margin-top:18px"><h2>Своя идея или причина выбора</h2><p class="inline-muted">Можно выбрать карточку или продолжить со своей задумкой. Запиши, почему этот вариант тебя заинтересовал.</p>${fieldHTML(project, { key: "selectionReason", label: "Почему ты хочешь работать над этой задачей?", placeholder: "Например: мне интересно 3D-моделирование и хочется навести порядок в деталях конструктора.", rows: 2 })}${fieldHTML(project, { key: "ownIdea", label: "Что ты хочешь исследовать или сделать?", placeholder: "Опиши свою идею в нескольких предложениях.", rows: 3, optional: true })}${project.direction === "noEquipment" ? fieldHTML(project, { key: "missingEquipment", label: "Какого оборудования не хватает?", placeholder: "Запиши, что недоступно и можно ли заменить это макетом или другими материалами." }) : ""}<div class="button-row"><button class="button button-primary" data-action="own-situation">Продолжить со своей идеей →</button><button class="button button-secondary" data-action="navigator">Назад к вариантам</button></div></section>`;
}

function renderRoute(project) {
  if (!project) return renderHome();
  const index = Math.max(0, Math.min(project.routeStep || 0, ROUTE_STEPS.length - 1));
  const step = ROUTE_STEPS[index];
  const completed = project.completedSteps.includes(step.id);
  const situation = selectedSituation(project);
  let fields = step.fields.map(field => fieldHTML(project, field)).join("");
  if (step.id === "analogs") fields = `${recordList(project, "analogs", "Сравни решения", "Добавь несколько способов. Можно начать с двух.", [{ key: "title", label: "Способ или аналог", kind: "text", placeholder: "Например: коробка с перегородками" }, { key: "benefits", label: "Что в нём удобно?", placeholder: "Что помогает решить задачу?" }, { key: "limits", label: "Что может не подойти?", placeholder: "Какие есть ограничения?" }], "Добавить способ", "Пока нет сравнений. Добавь один-два способа.")}${fields}`;
  if (step.id === "plan") fields = `${recordList(project, "planItems", "Задачи и сроки", "Разбей цель на конкретные действия.", [{ key: "task", label: "Что нужно сделать?", kind: "text", placeholder: "Одно понятное действие" }, { key: "deadline", label: "К какому сроку?", kind: "date" }, { key: "done", label: "Отметить выполненным", kind: "checkbox" }], "Добавить задачу", "Добавь первые шаги своего плана.")}${fields}`;
  if (step.id === "making") fields = `${fields}${recordList(project, "workLogs", "Дневник работы", "Фиксируй действия и следующий шаг.", [{ key: "date", label: "Дата", kind: "date" }, { key: "activity", label: "Что сделал(а)?", placeholder: "Коротко опиши действие." }, { key: "result", label: "Что получилось?", placeholder: "Результат или новое наблюдение." }, { key: "difficulty", label: "Что было трудно?", placeholder: "Можно оставить пустым, если трудностей не было." }, { key: "nextStep", label: "Что дальше?", placeholder: "Следующее небольшое действие." }], "Добавить запись", "Добавляй короткие записи после работы над проектом.")}`;
  if (step.id === "testing") fields = `${fields}${recordList(project, "trials", "Записи испытаний", "Для каждой проверки запиши условия, наблюдение и вывод.", [{ key: "date", label: "Дата", kind: "date" }, { key: "whatChecked", label: "Что проверял(а)?", placeholder: "Критерий или вопрос." }, { key: "conditions", label: "В каких условиях?", placeholder: "Что подготовил(а) и что оставил(а) одинаковым?" }, { key: "observation", label: "Что заметил(а)?", placeholder: "Факты, а не догадки." }, { key: "conclusion", label: "Какой вывод сделал(а)?", placeholder: "Что показала проверка?" }], "Добавить испытание", "Запиши испытание или наблюдение.")}`;
  const progress = percent(project);
  return `<section class="page-heading"><span class="eyebrow">Маршрут проекта · шаг ${index + 1} из ${ROUTE_STEPS.length}</span><h1>${escapeHTML(projectName(project))}</h1><p>${situation ? `Отправная точка: ${escapeHTML(situation.title)}.` : project.ownIdea ? `Твоя идея: ${escapeHTML(project.ownIdea)}` : "Можно менять направление и возвращаться к предыдущим решениям."}</p></section><div class="route-layout"><aside class="card route-sidebar"><h2>Этапы проекта</h2><nav class="step-nav" aria-label="Шаги проекта">${ROUTE_STEPS.map((item, stepNumber) => `<button class="${stepNumber === index ? "active" : ""}" data-action="goto-step" data-index="${stepNumber}" aria-current="${stepNumber === index ? "step" : "false"}"><span class="step-number">${stepNumber + 1}</span><span class="step-label">${item.title}</span><span class="step-check">${project.completedSteps.includes(item.id) ? "✓" : ""}</span></button>`).join("")}</nav></aside><div class="route-content"><section class="card route-progress-card"><div class="progress-line"><span style="width:${progress}%"></span></div><div class="progress-caption"><span>Отмечено шагов: ${project.completedSteps.length} из ${ROUTE_STEPS.length}</span><span id="save-label">Сохранено на этом устройстве</span></div></section><section class="card step-card"><span class="eyebrow">Шаг ${index + 1}</span><h2>${step.title}</h2><p>${step.intro}</p><div class="notice"><strong>Зачем этот шаг?</strong><p>${step.why}</p></div>${fields}<div class="step-tip">💬 Подсказка: записывай свои наблюдения и решения. Эти объяснения пригодятся в письменной работе и на защите.</div><div class="step-footer"><button class="check-button ${completed ? "done" : ""}" data-action="toggle-complete" data-step-id="${step.id}">${completed ? "✓ Шаг отмечен" : "○ Отметить шаг выполненным"}</button><div class="button-row"><button class="button button-secondary" data-action="previous-step" ${index === 0 ? "disabled" : ""}>← Назад</button>${index < ROUTE_STEPS.length - 1 ? `<button class="button button-primary" data-action="next-step">Дальше →</button>` : `<button class="button button-primary" data-action="workspace">К готовому проекту →</button>`}</div></div></section><div class="button-row" style="margin-top:14px"><button class="button button-quiet" data-action="navigator">↶ Пересмотреть выбор направления</button><button class="button button-quiet" data-action="workspace">Открыть материалы проекта →</button></div></div></div>`;
}

function renderWorkspace(project) {
  if (!project) return renderHome();
  const tabs = [["overview", "Обзор"], ["document", "Документ"], ["presentation", "Презентация"], ["review", "Самопроверка"], ["defense", "Защита"], ["guide", "Памятки"]];
  return `<section class="page-heading"><span class="eyebrow">Рабочее пространство</span><h1>${escapeHTML(projectName(project))}</h1><p>Собери материалы проекта, подготовь письменную работу и потренируй защиту. Все записи сохраняются в браузере.</p></section><div class="workspace-tabs" role="tablist" aria-label="Материалы проекта">${tabs.map(([id, title]) => `<button role="tab" aria-selected="${app.workspaceTab === id}" class="tab-button ${app.workspaceTab === id ? "active" : ""}" data-action="workspace-tab" data-tab="${id}">${title}</button>`).join("")}</div>${renderWorkspaceTab(project)}`;
}
function renderWorkspaceTab(project) {
  switch (app.workspaceTab) {
    case "document": return renderDocument(project);
    case "presentation": return renderPresentation(project);
    case "review": return renderReview(project);
    case "defense": return renderDefense(project);
    case "guide": return renderGuide();
    default: return renderWorkspaceOverview(project);
  }
}
function renderWorkspaceOverview(project) {
  const completed = project.completedSteps.length;
  const nextTask = project.planItems.find(item => item.task && !item.done)?.task || project.nextAction || "Добавь ближайший шаг в разделе «План».";
  const cards = [
    ["🗂️", "Паспорт и ход проекта", "Вернись к записям маршрута, решениям и испытаниям.", "route", "Открыть маршрут"],
    ["📝", "Письменная работа", "Собери введение, теорию, практическую часть и выводы.", "workspace-tab", "Открыть документ", "document"],
    ["📊", "План презентации", "Заполни слайды и запиши, что будешь показывать.", "workspace-tab", "Открыть план", "presentation"],
    ["🎤", "Репетиция защиты", "Потренируй ответы на примерные вопросы жюри.", "workspace-tab", "Начать репетицию", "defense"],
    ["✅", "Самопроверка", "Проверь, готов ли проект к представлению.", "workspace-tab", "Проверить", "review"],
    ["📚", "Материалы и памятки", "Открой подсказки по теории, документу и защите.", "workspace-tab", "Читать памятки", "guide"]
  ];
  return `<div class="two-column"><section class="card content-card"><span class="eyebrow">Текущий результат</span><h2>${escapeHTML(project.topic || "Тема пока не указана")}</h2><p>${escapeHTML(project.goalText || "Заполни цель и критерии успеха в маршруте.")}</p><div class="progress-line"><span style="width:${percent(project)}%"></span></div><div class="progress-caption"><span>${completed} из ${ROUTE_STEPS.length} шагов отмечено</span><span>${percent(project)}%</span></div><div class="button-row"><button class="button button-primary" data-action="route">Продолжить маршрут</button><button class="button button-secondary" data-action="print-passport">Печать паспорта</button><button class="button button-secondary" data-action="export-project" data-id="${escapeHTML(project.id)}">Экспорт проекта</button></div></section><aside class="card content-card"><span class="eyebrow">Ближайшее действие</span><h2>${escapeHTML(nextTask)}</h2><p class="inline-muted">Дата защиты: ${project.defenseDate ? escapeHTML(formatDate(project.defenseDate)) : "пока не указана"}</p><button class="button button-secondary button-small" data-action="workspace-tab" data-tab="defense">Открыть подготовку к защите</button></aside></div><section class="section-heading"><div><h2>Разделы проекта</h2><p>Переключайся между материалами по мере готовности.</p></div></section><div class="grid tile-grid">${cards.map(([icon, title, text, action, link, tab]) => `<article class="card workspace-card"><span class="icon">${icon}</span><h3>${title}</h3><p>${text}</p><button class="link-button" data-action="${action}" ${tab ? `data-tab="${tab}"` : ""}>${link} →</button></article>`).join("")}</div><section class="danger-zone"><button class="button button-quiet" data-action="navigator">Изменить направление и карточку ситуации</button></section>`;
}

function renderDocument(project) {
  const w = project.workspace;
  const fields = [
    { key: "workspace.authorName", label: "Автор", placeholder: "Имя и фамилия" },
    { key: "workspace.className", label: "Класс", placeholder: "Например: 5 «А»" },
    { key: "workspace.schoolName", label: "Школа", placeholder: "Название школы" },
    { key: "workspace.supervisorName", label: "Наставник", placeholder: "Учитель или руководитель" },
    { key: "workspace.schoolYear", label: "Учебный год", placeholder: "Например: 2026–2027" },
    { key: "workspace.introductionText", label: "Введение", placeholder: "Тема, проблема, цель и задачи проекта.", rows: 6, full: true },
    { key: "workspace.theoryText", label: "Теоретическая часть", placeholder: "Что ты узнал(а) из источников? Объясни своими словами.", rows: 7, full: true },
    { key: "workspace.practicalText", label: "Практическая часть", placeholder: "Что ты сделал(а), какие материалы использовал(а), как проверял(а)?", rows: 7, full: true },
    { key: "workspace.conclusionText", label: "Заключение", placeholder: "Что получилось? Достигнута ли цель? Чему ты научился(ась)?", rows: 5, full: true },
    { key: "workspace.sourcesText", label: "Список источников", placeholder: "Запиши книги, сайты и материалы, которыми пользовался(ась). Один источник — одна строка.", rows: 5, full: true }
  ];
  return `<div class="two-column"><section class="card content-card"><span class="eyebrow">Черновик документа</span><h2>Собери письменную работу</h2><p class="inline-muted">Это рабочий черновик. Учитель может задать другую структуру и правила оформления.</p><div class="field-grid">${fields.map(field => fieldHTML(project, field)).join("")}</div><div class="button-row"><button class="button button-primary" data-action="print-document">Печать / сохранить PDF</button><button class="button button-secondary" data-action="workspace-tab" data-tab="guide">Открыть памятку о документе</button></div></section><aside class="card content-card"><h2>Оформление для черновика</h2><p class="inline-muted">Примерные настройки. Требования учителя важнее.</p><div class="field-grid">${fieldHTML(project, { key: "workspace.documentFontName", label: "Шрифт", kind: "select", options: ["Times New Roman", "Arial", "Calibri"] })}${fieldHTML(project, { key: "workspace.documentFontSize", label: "Размер основного текста", kind: "select", options: ["12", "13", "14", "16"] })}${fieldHTML(project, { key: "workspace.documentLineSpacing", label: "Интервал", kind: "select", options: ["1", "1,15", "1,5", "2"] })}${fieldHTML(project, { key: "workspace.documentAlignment", label: "Выравнивание", kind: "select", options: ["По ширине", "По левому краю"] })}${fieldHTML(project, { key: "workspace.documentFirstLineIndent", label: "Отступ первой строки", kind: "select", options: ["Без отступа", "1,25 см", "1,27 см"] })}</div><div class="notice yellow"><strong>Перед сдачей</strong><p>Сверь поля, титульный лист, шрифт и список источников с образцом школы.</p></div></aside></div>`;
}
function renderPresentation(project) {
  const slides = project.workspace.presentationSlides || [];
  return `<section class="card content-card"><span class="eyebrow">План рассказа</span><h2>Подготовь слайды презентации</h2><p class="inline-muted">План можно перенести в редактор презентаций, который использует школа. Здесь сохраняются заголовки, заметки и идеи для иллюстраций.</p><div class="record-list">${slides.map((slide, index) => `<article class="record-card"><div class="record-head"><strong>Слайд ${index + 1} · ${escapeHTML(slide.title)}</strong></div><div class="field-grid"><label class="field"><span class="field-label">Заголовок</span><input class="input" data-slide-id="${escapeHTML(slide.id)}" data-slide-field="title" value="${escapeHTML(slide.title)}"></label><label class="field"><span class="field-label">Что показать?</span><input class="input" data-slide-id="${escapeHTML(slide.id)}" data-slide-field="visualIdea" value="${escapeHTML(slide.visualIdea)}"></label><label class="field full"><span class="field-label">Заметки для выступления</span><textarea class="textarea compact" rows="3" data-slide-id="${escapeHTML(slide.id)}" data-slide-field="notes" placeholder="Главная мысль, которую ты расскажешь на этом слайде.">${escapeHTML(slide.notes)}</textarea></label></div></article>`).join("")}</div><div class="button-row"><button class="button button-primary" data-action="print-slides">Печать плана / сохранить PDF</button><button class="button button-secondary" data-action="workspace-tab" data-tab="guide">Памятка по презентации</button></div></section>`;
}
function renderReview(project) {
  const score = REVIEW_ITEMS.reduce((sum, [key]) => sum + Number(project.review[key] || 0), 0);
  const maxScore = REVIEW_ITEMS.length * 2;
  return `<div class="two-column"><section class="card content-card"><span class="eyebrow">Проверка перед защитой</span><h2>Что уже готово?</h2><p class="inline-muted">Отметь, насколько каждый пункт готов. Если выбрал(а) «ещё работаю», это не ошибка — это следующий шаг.</p><div>${REVIEW_ITEMS.map(([key, text]) => `<div class="score-row"><label for="review-${key}">${escapeHTML(text)}</label><select class="select" id="review-${key}" data-review-key="${key}"><option value="0" ${Number(project.review[key] || 0) === 0 ? "selected" : ""}>Ещё работаю</option><option value="1" ${Number(project.review[key] || 0) === 1 ? "selected" : ""}>Почти готово</option><option value="2" ${Number(project.review[key] || 0) === 2 ? "selected" : ""}>Проверил(а)</option></select></div>`).join("")}</div></section><aside class="card content-card"><span class="eyebrow">Самооценка</span><h2>${score} из ${maxScore}</h2><div class="progress-line"><span style="width:${Math.round(score / maxScore * 100)}%"></span></div><p class="inline-muted">Это подсказка для планирования, а не школьная отметка. Обсуди незавершённые пункты с наставником.</p><button class="button button-secondary" data-action="route">Вернуться к маршруту</button></aside></div>`;
}
function filled(value, fallback) { return value?.trim() || fallback; }
function defenseQuestions(project) {
  const topic = filled(project.topic, "название своего проекта");
  const problem = filled(project.problemStatement, "опиши проблему своими словами");
  const product = filled(project.productName, "свой продукт или результат");
  const interest = filled(project.interestsText, "свой интерес или наблюдение");
  const tested = project.trials?.at(-1);
  return [
    ["choice", "Почему ты выбрал(а) эту тему?", ["Назови тему.", "Свяжи её со своим интересом или наблюдением.", "Скажи, кому это может помочь."], `«Моя тема — „${topic}“. Мне интересно ${interest}, поэтому я решил(а) разобраться в этой задаче и попробовать её решить».`],
    ["problem", "Какую задачу решает твой проект?", ["Скажи, что происходит сейчас.", "Объясни, что хотелось бы изменить.", "Назови человека или группу, для кого это важно."], `«Проблема в том, что ${problem}. Я хочу изменить эту ситуацию для тех, кому она мешает».`],
    ["result", "Что ты сделал(а) в проекте?", ["Назови продукт.", "Коротко опиши главную особенность.", "Покажи результат, если это возможно."], `«Я сделал(а) ${product}. В итоге ${filled(project.finalResultText, "получился результат, который я проверил(а)") }».`],
    ["choice-of-solution", "Почему ты выбрал(а) именно такой способ решения?", ["Упомяни, что сравнивал(а).", "Назови важное достоинство и ограничение.", "Объясни свой вывод."], `«Я сравнил(а) несколько способов. Мой вывод: ${filled(project.analogsConclusion, "этот вариант подходит моей задаче")}. Поэтому я выбрал(а) такое решение».`],
    ["testing", "Как ты проверил(а), что получилось?", ["Скажи, что проверял(а).", "Назови условия проверки.", "Расскажи, что заметил(а), не придумывая цифр."], `«Я проверял(а) проект в таких условиях: ${filled(project.checkConditions, "назову условия проверки")}. Я заметил(а): ${filled(tested?.observation, "расскажу о своём наблюдении")}. Мой вывод: ${filled(tested?.conclusion, "объясню, что показала проверка") }».`],
    ["difficulty", "Что было самым трудным и как ты справился(ась)?", ["Назови одну трудность.", "Расскажи, что попробовал(а).", "Скажи, к кому обратился(ась), если нужна была помощь."], `«Сложным оказалось ${filled(project.workLogs?.at(-1)?.difficulty, "одно из действий проекта")}. Я попробовал(а) разобраться и при необходимости попросил(а) совет».`],
    ["improvement", "Что бы ты изменил(а), если продолжишь проект?", ["Назови одно улучшение.", "Объясни, почему оно пригодится.", "Скажи, как проверишь его."], `«В следующей версии я бы ${filled(project.resultChanges, "добавил(а) новое улучшение")}, а затем проверил(а), стало ли лучше».`],
    ["learning", "Чему ты научился(ась) во время проекта?", ["Назови конкретное умение.", "Приведи пример из работы.", "Скажи, где применишь это дальше."], `«Во время проекта я научился(ась) ${filled(project.resultReflection, "новому способу работать над задачей")}. Это пригодится мне в следующих проектах».`]
  ].map(([id, prompt, structure, example]) => ({ id, prompt, structure, example }));
}
function renderDefense(project) {
  const questions = defenseQuestions(project);
  const index = app.questionIndex % questions.length;
  const question = questions[index];
  return `<div class="two-column"><section class="card content-card"><span class="eyebrow">День защиты</span><h2>Запланируй подготовку</h2>${fieldHTML(project, { key: "defenseDate", label: "Дата защиты", kind: "date", hint: "Веб-версия сохранит дату и покажет её здесь. Системное уведомление при закрытом сайте не отправляется." })}<div class="notice mint"><strong>Проверь до выступления</strong><p>Документ и презентация открываются, готовый результат можно показать, а записи испытаний находятся под рукой.</p></div><button class="button button-secondary" data-action="print-passport">Распечатать паспорт проекта</button></section><section class="card question-card"><span class="question-counter">Вопрос ${index + 1} из ${questions.length}</span><h2>${escapeHTML(question.prompt)}</h2><p class="inline-muted">Потренируй ответ своими словами. Сначала ответь на вопрос, затем добавь пример из своего проекта и вывод.</p><label class="field"><span class="field-label">Мой ответ</span><textarea class="textarea" rows="5" data-answer-id="${question.id}" placeholder="Запиши свою версию ответа…">${escapeHTML(project.defenseAnswers[question.id] || "")}</textarea></label><details class="card-details"><summary>Посмотреть структуру ответа</summary><ol class="answer-steps">${question.structure.map(item => `<li>${escapeHTML(item)}</li>`).join("")}</ol></details><details class="example-answer"><summary><strong>Пример ответа</strong></summary><p>${escapeHTML(question.example)}</p><span class="inline-muted">Измени пример так, чтобы он точно соответствовал твоей работе.</span></details><div class="button-row" style="margin-top:18px"><button class="button button-primary" data-action="next-question">Следующий вопрос →</button><button class="button button-secondary" data-action="workspace-tab" data-tab="review">К самопроверке</button></div></section></div>`;
}

function renderGuide() {
  if (!app.guides.length) return `<section class="page-heading"><h1>Памятки</h1><p>Не удалось загрузить материалы. Проверь подключение при первом открытии сайта.</p></section>`;
  return `<section class="page-heading"><span class="eyebrow">Материалы для самостоятельной работы</span><h1>Памятки по проекту</h1><p>Короткие подсказки можно открыть в любой момент. Требования школы и советы учителя важнее примерных настроек из карточек.</p></section><div class="guide-list">${app.guides.map((guide, index) => `<details class="card guide-item" ${index === 0 ? "open" : ""}><summary><h3>${escapeHTML(guide.title)}</h3><p>${escapeHTML(guide.summary || "")}</p></summary><div class="guide-body">${(guide.sections || []).map(section => `<section class="guide-section"><h4>${escapeHTML(section.title)}</h4><p>${escapeHTML(section.text || "")}</p>${section.points?.length ? `<ul>${section.points.map(point => `<li>${escapeHTML(point)}</li>`).join("")}</ul>` : ""}</section>`).join("")}${guide.note ? `<div class="notice yellow"><strong>Обрати внимание</strong><p>${escapeHTML(guide.note)}</p></div>` : ""}</div></details>`).join("")}</div>`;
}

function formatDate(value) {
  if (!value) return "не указана";
  const date = new Date(`${value}T12:00:00`);
  return Number.isNaN(date.valueOf()) ? value : new Intl.DateTimeFormat("ru-RU", { dateStyle: "long" }).format(date);
}
function printParagraph(value) { return value?.trim() ? `<p>${escapeHTML(value)}</p>` : `<p>Пока не заполнено.</p>`; }
function printSection(title, body) { return `<section class="print-block"><h2>${escapeHTML(title)}</h2>${printParagraph(body)}</section>`; }
function createPrintSheet(project, mode) {
  const situation = selectedSituation(project);
  const w = project.workspace;
  if (mode === "document") {
    return `<h1>${escapeHTML(project.topic || "Письменная работа по проекту")}</h1><p class="print-meta">${escapeHTML(w.schoolName)}<br>${escapeHTML(w.authorName)}${w.className ? ` · ${escapeHTML(w.className)}` : ""}<br>${w.supervisorName ? `Наставник: ${escapeHTML(w.supervisorName)}<br>` : ""}${escapeHTML(w.schoolYear)}</p>${printSection("Введение", w.introductionText)}${printSection("Теоретическая часть", w.theoryText)}${printSection("Практическая часть", w.practicalText)}${printSection("Заключение", w.conclusionText)}${printSection("Список источников", w.sourcesText)}<p>Параметры образца: ${escapeHTML(w.documentFontName)}, ${escapeHTML(w.documentFontSize)} пт; интервал ${escapeHTML(w.documentLineSpacing)}; выравнивание ${escapeHTML(w.documentAlignment)}.</p>`;
  }
  if (mode === "slides") {
    return `<h1>План презентации: ${escapeHTML(project.topic || "Проект")}</h1><p class="print-meta">${escapeHTML(w.authorName)}${w.className ? ` · ${escapeHTML(w.className)}` : ""}</p><ol>${w.presentationSlides.map(slide => `<li class="print-block"><h2>${escapeHTML(slide.title)}</h2><p><strong>Рассказать:</strong> ${escapeHTML(slide.notes || "Заполни заметки к слайду.")}</p><p><strong>Показать:</strong> ${escapeHTML(slide.visualIdea || "")}</p></li>`).join("")}</ol>`;
  }
  return `<h1>Паспорт проекта</h1><p class="print-meta">${escapeHTML(project.topic || projectName(project))}<br>${escapeHTML(w.authorName)}${w.className ? ` · ${escapeHTML(w.className)}` : ""}<br>${escapeHTML(w.schoolName)}${w.schoolYear ? ` · ${escapeHTML(w.schoolYear)}` : ""}</p>${situation ? printSection("Выбранная ситуация", situation.situation) : ""}${printSection("Почему выбрана эта задача", project.selectionReason)}${printSection("Что интересно и почему", `${project.interestsText}\n\n${project.interestsWhy}`)}${printSection("Наблюдение", `${project.observationWho}\n${project.observationSituation}\n${project.observationNotes}\n${project.observationWhy}`)}${printSection("Проблема", `${project.problemStatement}\n\nПочему выбрана: ${project.problemWhy}`)}${printSection("Аналоги и вывод", `${(project.analogs || []).map(item => `${item.title}: удобно — ${item.benefits}; ограничение — ${item.limits}`).join("\n")}\n${project.analogsConclusion}`)}${printSection("Возможности и объём работы", `${project.realisticScope}\nВремя: ${project.timeAvailable}\nМатериалы: ${project.materialsHave}\nПомощь: ${project.helpAvailable}\nЗапасной план: ${project.riskAndAlternative}`)}${printSection("Замысел и цель", `${project.topic}\nПродукт: ${project.productName}\n${project.solutionFeatures}\nЦель: ${project.goalText}\nКритерии: ${project.successCriteria}\nУсловия проверки: ${project.checkConditions}`)}${printSection("План", (project.planItems || []).map(item => `${item.task || "Задача"} — ${formatDate(item.deadline)}`).join("\n"))}${printSection("Выполнение", (project.workLogs || []).map(item => `${formatDate(item.date)}: ${item.activity}\nРезультат: ${item.result}\nСледующий шаг: ${item.nextStep}`).join("\n"))}${printSection("Проверки", (project.trials || []).map(item => `${formatDate(item.date)}: ${item.whatChecked}\nУсловия: ${item.conditions}\nНаблюдение: ${item.observation}\nВывод: ${item.conclusion}`).join("\n"))}${printSection("Итог", `${project.finalResultText}\nИзменения: ${project.resultChanges}\nЧему научился(ась): ${project.resultReflection}`)}`;
}
function printProject(mode) {
  const project = activeProject();
  if (!project) return;
  document.querySelector("#print-sheet").innerHTML = createPrintSheet(project, mode);
  document.body.classList.add("printing");
  setTimeout(() => window.print(), 80);
}
window.addEventListener("afterprint", () => document.body.classList.remove("printing"));

function downloadJSON(project) {
  const blob = new Blob([JSON.stringify({ format: "robo-project-v1", project }, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = `${(project.topic || project.draftTitle || "robo-project").replace(/[^\p{L}\p{N}-]+/gu, "-").replace(/^-|-$/g, "") || "robo-project"}.json`;
  anchor.click();
  URL.revokeObjectURL(url);
  showToast("Копия проекта скачана");
}
async function importProject(file) {
  try {
    const data = JSON.parse(await file.text());
    const source = data.project || data;
    if (!source || typeof source !== "object" || !source.id) throw new Error("В файле нет проекта Robo");
    const project = Object.assign(emptyProject(), source);
    project.id = uid();
    project.updatedAt = new Date().toISOString();
    project.workspace = Object.assign(emptyProject().workspace, source.workspace || {});
    project.review = source.review || {};
    project.defenseAnswers = source.defenseAnswers || {};
    app.projects.unshift(project);
    await repository.save(project);
    app.activeId = project.id;
    app.view = "workspace";
    app.workspaceTab = "overview";
    render();
    showToast("Проект импортирован в этот браузер");
  } catch (error) {
    showToast(error.message || "Не удалось прочитать файл");
  }
}

function defaultRecord(collection) {
  const today = new Date().toISOString().slice(0, 10);
  const base = { id: uid() };
  if (collection === "analogs") return { ...base, title: "", benefits: "", limits: "" };
  if (collection === "planItems") return { ...base, task: "", deadline: "", done: false };
  if (collection === "workLogs") return { ...base, date: today, activity: "", result: "", difficulty: "", nextStep: "" };
  if (collection === "trials") return { ...base, date: today, whatChecked: "", conditions: "", observation: "", conclusion: "" };
  return base;
}
function chooseSituation(id) {
  const project = activeProject();
  const card = app.situations.find(item => item.id === id);
  if (!project || !card) return;
  project.selectedSituationId = card.id;
  project.projectArea = card.area || "all";
  if (!project.problemStatement) project.problemStatement = card.situation;
  if (!project.problemNow) project.problemNow = card.situation;
  if (!project.draftTitle || project.draftTitle === "Новый проект") project.draftTitle = card.title;
  app.stepIndex = 0;
  project.routeStep = 0;
  app.view = "route";
  repository.save(project);
  render();
}

main.addEventListener("input", event => {
  const target = event.target;
  const project = activeProject();
  if (!project) return;
  if (target.dataset.bind) {
    const value = target.type === "checkbox" ? target.checked : target.value;
    setPath(project, target.dataset.bind, value);
    scheduleSave();
  }
  if (target.dataset.recordField) {
    const record = (project[target.dataset.recordCollection] || []).find(item => item.id === target.dataset.recordId);
    if (record) { record[target.dataset.recordField] = target.type === "checkbox" ? target.checked : target.value; scheduleSave(); }
  }
  if (target.dataset.slideField) {
    const slide = project.workspace.presentationSlides.find(item => item.id === target.dataset.slideId);
    if (slide) { slide[target.dataset.slideField] = target.value; scheduleSave(); }
  }
  if (target.dataset.answerId) {
    project.defenseAnswers[target.dataset.answerId] = target.value;
    scheduleSave();
  }
  if (target.id === "situation-search") {
    app.search = target.value;
    const query = app.search.trim().toLocaleLowerCase("ru");
    document.querySelectorAll("[data-situation-card]").forEach(card => { card.hidden = query && !card.textContent.toLocaleLowerCase("ru").includes(query); });
  }
});

main.addEventListener("change", event => {
  const target = event.target;
  const project = activeProject();
  if (!project) return;
  if (target.dataset.bind) {
    setPath(project, target.dataset.bind, target.value);
    scheduleSave();
  }
  if (target.dataset.recordField) {
    const record = (project[target.dataset.recordCollection] || []).find(item => item.id === target.dataset.recordId);
    if (record) { record[target.dataset.recordField] = target.type === "checkbox" ? target.checked : target.value; scheduleSave(); }
  }
  if (target.dataset.reviewKey) {
    project.review[target.dataset.reviewKey] = Number(target.value);
    scheduleSave();
    render();
  }
  if (target.id === "area-filter") {
    app.areaFilter = target.value;
    render();
  }
});

main.addEventListener("click", async event => {
  const button = event.target.closest("[data-action]");
  if (!button) return;
  const action = button.dataset.action;
  const project = activeProject();
  if (action === "home") { app.view = "home"; render(); return; }
  if (action === "new-project") {
    const created = emptyProject();
    app.projects.unshift(created);
    app.activeId = created.id;
    app.view = "navigator";
    await repository.save(created);
    render();
    return;
  }
  if (action === "open-project") {
    app.activeId = button.dataset.id;
    const selected = activeProject();
    app.view = selected?.direction ? "route" : "navigator";
    if (selected) { app.stepIndex = selected.routeStep || 0; app.workspaceTab = "overview"; }
    render();
    return;
  }
  if (action === "delete-project") {
    const id = button.dataset.id;
    if (!window.confirm("Удалить этот проект из браузера? Это действие нельзя отменить.")) return;
    await repository.remove(id);
    app.projects = app.projects.filter(item => item.id !== id);
    if (app.activeId === id) app.activeId = null;
    render(); showToast("Проект удалён"); return;
  }
  if (action === "export-project") { const selected = app.projects.find(item => item.id === button.dataset.id); if (selected) downloadJSON(selected); return; }
  if (action === "import-trigger") { document.querySelector("#import-file").click(); return; }
  if (action === "guide") { app.view = "guide"; render(); return; }
  if (action === "navigator") { if (project) { app.view = "navigator"; render(); } return; }
  if (action === "route") { if (project) { app.view = "route"; app.stepIndex = project.routeStep || 0; render(); } return; }
  if (action === "workspace") { if (project) { app.view = "workspace"; app.workspaceTab = "overview"; render(); } return; }
  if (action === "workspace-tab") { if (project) { app.view = "workspace"; app.workspaceTab = button.dataset.tab || "overview"; render(); } return; }
  if (action === "choose-direction") { if (project) { project.direction = button.dataset.direction; app.view = "situations"; app.search = ""; app.areaFilter = "all"; repository.save(project); render(); } return; }
  if (action === "select-situation") { chooseSituation(button.dataset.id); return; }
  if (action === "own-situation") {
    if (!project) return;
    project.selectedSituationId = null;
    project.direction ||= "customProposal";
    if (!project.problemStatement && project.ownIdea) project.problemStatement = project.ownIdea;
    if (project.ownIdea && project.draftTitle === "Новый проект") project.draftTitle = project.ownIdea.slice(0, 52);
    project.routeStep = 0; app.view = "route"; app.stepIndex = 0; await repository.save(project); render(); return;
  }
  if (action === "goto-step") { if (project) { project.routeStep = Number(button.dataset.index); app.stepIndex = project.routeStep; app.view = "route"; render(); } return; }
  if (action === "previous-step" || action === "next-step") {
    if (!project) return;
    const delta = action === "next-step" ? 1 : -1;
    project.routeStep = Math.max(0, Math.min(ROUTE_STEPS.length - 1, (project.routeStep || 0) + delta));
    app.stepIndex = project.routeStep; await repository.save(project); render(); return;
  }
  if (action === "toggle-complete") {
    if (!project) return;
    const id = button.dataset.stepId;
    project.completedSteps = project.completedSteps.includes(id) ? project.completedSteps.filter(item => item !== id) : [...project.completedSteps, id];
    await repository.save(project); render(); return;
  }
  if (action === "add-record") {
    if (!project) return;
    const key = button.dataset.collection;
    project[key] ||= [];
    project[key].push(defaultRecord(key));
    await repository.save(project); render(); return;
  }
  if (action === "remove-record") {
    if (!project) return;
    const key = button.dataset.collection;
    project[key] = (project[key] || []).filter(item => item.id !== button.dataset.recordId);
    await repository.save(project); render(); return;
  }
  if (action === "next-question") { app.questionIndex += 1; render(); return; }
  if (action === "print-passport") { printProject("passport"); return; }
  if (action === "print-document") { printProject("document"); return; }
  if (action === "print-slides") { printProject("slides"); return; }
});

document.querySelector("#import-file").addEventListener("change", async event => {
  const file = event.target.files?.[0];
  if (file) await importProject(file);
  event.target.value = "";
});
document.querySelector('[data-action="import-trigger"]').addEventListener("click", () => document.querySelector("#import-file").click());

document.addEventListener("visibilitychange", async () => {
  if (document.visibilityState !== "hidden") return;
  const project = activeProject();
  if (!project) return;
  clearTimeout(saveTimer);
  try { await repository.save(project); } catch { /* Следующее открытие предложит сохранить резервную копию. */ }
});

async function start() {
  try {
    const [situationsResponse, guidesResponse] = await Promise.all([
      fetch("./situations.json"), fetch("./project_guide.json")
    ]);
    if (!situationsResponse.ok || !guidesResponse.ok) throw new Error("Не удалось загрузить материалы");
    [app.situations, app.guides] = await Promise.all([situationsResponse.json(), guidesResponse.json()]);
    app.projects = await repository.all();
    render();
    if ("serviceWorker" in navigator && location.protocol !== "file:") {
      navigator.serviceWorker.register("./sw.js").catch(() => showToast("Офлайн-кэш не включился. Проверь подключение."));
    }
  } catch (error) {
    main.innerHTML = `<section class="error-state"><div class="empty-emoji">📡</div><h1>Не удалось открыть материалы</h1><p>Первый раз открой сайт с подключением к интернету. После загрузки Robo сохранит материалы для работы офлайн.</p><p class="inline-muted">${escapeHTML(error.message)}</p><button class="button button-primary" onclick="location.reload()">Попробовать снова</button></section>`;
  }
}
start();
