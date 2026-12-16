(() => {
  const repository = "https://github.com/AlexArceoDeveloper/portfolio";
  const projects = [
    {
      slug: "onestream-workspace-assemblies",
      number: "12",
      name: "OneStream Workspace Assemblies",
      repository: "https://github.com/AlexArceoDeveloper/OneStream-Workspace-Assemblies",
      source: "12-onestream-workspace-assemblies",
      demo: "flash-2026M3.html",
      focus: "A C# Workspace Assembly for financial reporting. The standalone demo compares actual and budgeted figures using simulated data.",
      focusEs: "Una Workspace Assembly en C# para informes financieros. La demo compara los resultados reales con el presupuesto a partir de datos simulados.",
      stack: ["C#", "OneStream", "XFBR", "Cube Views", ".NET 10"],
      architecture: "A service factory in the Default workspace routes calls to XFBR, Data Set and Dynamic Cube View services. The data sets and the offline report share the same C# calculations. The native Cube Views read the target cube instead of using sample data.",
      architectureEs: "Una fábrica de servicios en el workspace Default dirige las llamadas a XFBR, Data Set y Dynamic Cube View. Los conjuntos de datos y el informe independiente comparten los cálculos en C#. Las Cube Views nativas leen el cubo de destino en lugar de usar datos de ejemplo.",
      evidence: "Standalone .NET 10 demo and automated tests",
      evidenceEs: "Demo independiente en .NET 10 y pruebas automatizadas",
      details: {
        boundaries: "From OneStream to the report",
        implementation: "The demo runs without OneStream. Compile the native adapters in the target OneStream environment to verify the integration.",
        implementationTitle: "What to check",
        steps: [
          "Switch from Monthly to YTD. Operating result beats budget by €6,100 in March and €13,600 over the first quarter.",
          "Review the tests for the reporting logic outside OneStream.",
          "Trace a request by its correlation ID without logging sensitive data."
        ]
      },
      detailsEs: {
        boundaries: "De OneStream al informe",
        implementation: "La demo funciona sin OneStream. Para verificar la integración, compila los adaptadores nativos en el entorno de destino de OneStream.",
        implementationTitle: "Qué comprobar",
        steps: [
          "Alterna entre Mensual y Acumulado. El resultado supera el presupuesto en 6.100 € en marzo y en 13.600 € en el primer trimestre.",
          "Revisa las pruebas de la lógica del informe fuera de OneStream.",
          "Sigue una solicitud por su identificador de correlación sin registrar datos sensibles."
        ]
      }
    },
    { slug: "aspnet-core-api", number: "01", name: "ASP.NET Core API", focus: "A compact API reference implementation with explicit validation and integration tests.", focusEs: "Una implementación de referencia de API compacta con validación explícita y pruebas de integración.", stack: ["C#", "ASP.NET Core", "xUnit"], architecture: "A minimal API boundary keeps input validation, responses and integration behaviour easy to inspect.", architectureEs: "Un límite de API mínimo mantiene la validación de entrada, las respuestas y el comportamiento de integración fáciles de inspeccionar.", evidence: "Release build and xUnit API integration tests", evidenceEs: "Compilación Release y pruebas de integración de API con xUnit", source: "01-aspnet-core-api" },
    { slug: "ai-workflow-integration", number: "02", name: "AI Workflow Integration", focus: "A provider-neutral orchestration service with explicit tool boundaries and safe outputs.", focusEs: "Un servicio de orquestación neutral respecto al proveedor, con límites de herramientas explícitos y salidas seguras.", stack: [".NET", "REST APIs", "AI integration"], architecture: "The orchestration layer separates workflow intent from individual model-provider integrations.", architectureEs: "La capa de orquestación separa la intención del flujo de las integraciones concretas con proveedores de modelos.", evidence: "Release build in CI", evidenceEs: "Compilación Release en CI", source: "02-ai-workflow-integration" },
    { slug: "blazor-delivery-dashboard", number: "03", name: "Blazor Delivery Dashboard", focus: "A delivery-oriented Blazor interface that presents API-backed work clearly.", focusEs: "Una interfaz Blazor orientada a la entrega que presenta con claridad el trabajo respaldado por API.", stack: ["Blazor", "C#", "REST APIs"], architecture: "The UI consumes a defined application boundary and keeps operational status easy to understand.", architectureEs: "La interfaz consume un límite de aplicación definido y hace comprensible el estado operativo.", evidence: "Release build in CI", evidenceEs: "Compilación Release en CI", source: "03-blazor-delivery-dashboard" },
    { slug: "intelligent-commerce-platform", number: "04", name: "Intelligent Commerce Platform", focus: "A modern payments API with persistence, signed webhooks, idempotency and explainable risk rules.", focusEs: "Una API moderna de pagos con persistencia, webhooks firmados, idempotencia y reglas de riesgo explicables.", stack: [".NET 10", "EF Core", "PostgreSQL", "Docker"], architecture: "Domain rules, persistence and payment-facing boundaries are kept explicit for safe operational behaviour.", architectureEs: "Las reglas de dominio, la persistencia y los límites de pago se mantienen explícitos para un comportamiento operativo seguro.", evidence: "Executable domain tests, Compose and Kubernetes validation", evidenceEs: "Pruebas de dominio ejecutables y validación de Compose y Kubernetes", source: "04-intelligent-commerce-platform" },
    { slug: "agentic-knowledge-hub", number: "05", name: "Agentic Knowledge Hub", focus: "A grounded retrieval design with approval-aware agents, evaluation and external vector adapters.", focusEs: "Un diseño de recuperación fundamentada con agentes conscientes de aprobación, evaluación y adaptadores vectoriales externos.", stack: ["RAG", "Python", ".NET", "pgvector"], architecture: "Retrieval, evaluation and approval boundaries are independently testable rather than hidden inside a chat interface.", architectureEs: "Los límites de recuperación, evaluación y aprobación son comprobables de forma independiente, sin quedar ocultos en una interfaz de chat.", evidence: "Executable Python, safety, workflow and retrieval tests", evidenceEs: "Pruebas ejecutables de Python, seguridad, flujos y recuperación", source: "05-agentic-knowledge-hub" },
    { slug: "commerce-companion", number: "06", name: "Commerce Companion", focus: "A native .NET MAUI client that consumes the commerce API through typed, safe HTTP boundaries.", focusEs: "Un cliente nativo .NET MAUI que consume la API de comercio mediante límites HTTP tipados y seguros.", stack: [".NET MAUI", "C#", "MVVM"], architecture: "Client validation and API communication stay separated from the commerce service itself.", architectureEs: "La validación del cliente y la comunicación con la API permanecen separadas del propio servicio de comercio.", evidence: "Windows release build in CI", evidenceEs: "Compilación Release para Windows en CI", source: "06-commerce-companion" },
    { slug: "industrial-telemetry-platform", number: "07", name: "Industrial Telemetry Platform", focus: "A simulated industrial telemetry flow with MQTT ingestion, append-only events and an operations dashboard.", focusEs: "Un flujo simulado de telemetría industrial con ingesta MQTT, eventos de solo anexado y panel operativo.", stack: ["MQTT", "Blazor", "C#", "Docker"], architecture: "Telemetry ingestion, persistence and operations visibility are represented as distinct platform responsibilities.", architectureEs: "La ingesta de telemetría, la persistencia y la visibilidad operativa se representan como responsabilidades diferenciadas de plataforma.", evidence: "Executable rules and persistence tests", evidenceEs: "Reglas ejecutables y pruebas de persistencia", source: "07-industrial-telemetry-platform" },
    { slug: "ai-automation-backend", number: "08", name: "AI Automation Backend", focus: "A .NET 10 backend for agents, RAG, identity, observability and a Python neural-routing service.", focusEs: "Un backend .NET 10 para agentes, RAG, identidad, observabilidad y un servicio Python de enrutamiento neuronal.", stack: [".NET 10", "FastAPI", "OpenTelemetry", "PostgreSQL"], architecture: "The API, agent workflow, neural-routing service and operational telemetry are deliberately separated.", architectureEs: "La API, el flujo de agentes, el servicio de enrutamiento neuronal y la telemetría operativa están separados deliberadamente.", evidence: "Executable .NET and Python tests plus Compose topology", evidenceEs: "Pruebas ejecutables .NET y Python, además de topología Compose", source: "08-ai-automation-backend" },
    { slug: "ai-workflow-control-center", number: "09", name: "AI Workflow Control Center", focus: "An ASP.NET Core MVC control centre for explainable routing and approval-aware workflow planning.", focusEs: "Un centro de control ASP.NET Core MVC para enrutamiento explicable y planificación de flujos consciente de aprobaciones.", stack: ["ASP.NET Core MVC", "Razor", "C#"], architecture: "Strongly typed views make planning decisions and approval requirements visible to operators.", architectureEs: "Las vistas fuertemente tipadas hacen visibles para los operadores las decisiones de planificación y los requisitos de aprobación.", evidence: "Release build and executable planning tests", evidenceEs: "Compilación Release y pruebas ejecutables de planificación", source: "09-ai-workflow-control-center" },
    { slug: "field-assistant-blazor-hybrid", number: "10", name: "Field Assistant · Blazor Hybrid", focus: "A .NET MAUI Blazor Hybrid client with typed agent integration, HTTPS boundaries and an offline-safe outbox.", focusEs: "Un cliente .NET MAUI Blazor Hybrid con integración tipada de agentes, límites HTTPS y bandeja de salida segura sin conexión.", stack: [".NET MAUI", "Blazor Hybrid", "C#"], architecture: "Transient authentication, endpoint validation and offline handling are isolated in a reusable client core.", architectureEs: "La autenticación transitoria, la validación de endpoints y el manejo sin conexión se aíslan en un núcleo de cliente reutilizable.", evidence: "Windows release build and executable core tests", evidenceEs: "Compilación Release para Windows y pruebas ejecutables del núcleo", source: "10-field-assistant-blazor-hybrid" },
    { slug: "power-platform-service-requests", number: "11", name: "Power Platform Service Requests", focus: "An ALM-friendly request workflow design around Power Apps Canvas, SharePoint, Power Automate and Copilot Studio.", focusEs: "Un diseño de flujo de solicitudes compatible con ALM alrededor de Power Apps Canvas, SharePoint, Power Automate y Copilot Studio.", stack: ["Power Apps", "SharePoint", "Power Automate", "Copilot Studio"], architecture: "The Canvas app is the input boundary; SharePoint is the operational record; the flow validates, routes, records history and notifies owners.", architectureEs: "La aplicación Canvas es el límite de entrada; SharePoint, el registro operativo; y el flujo valida, enruta, registra historial y notifica a responsables.", evidence: "Offline schema and secret-safety validation", evidenceEs: "Validación sin conexión de esquemas y seguridad de secretos", source: "11-power-platform-service-requests" }
  ];

  const root = document.body.dataset.root || ".";
  const app = document.getElementById("app");
  const projectSlug = document.body.dataset.project;
  const escape = (value) => value.replace(/[&<>"]/g, character => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[character]);
  const copy = {
    en: {
      projects: "Projects",
      footer: "Personal engineering demonstrations. They are separate from professional employment experience and contain no employer-confidential information, credentials or production data.",
      exploreProjects: "Explore projects",
      projectCount: `${projects.length} projects`,
      viewSource: "View source and documentation",
      allProjects: "All projects",
      stack: "Technologies",
      verification: "Verification",
      scope: "Scope",
      personal: "Personal engineering demonstration",
      architecture: "Architecture",
      boundaries: "Intentional boundaries",
      implementation: "Implementation details, run instructions and supporting artefacts are maintained in the project source folder.",
      evidence: "Engineering evidence",
      implementationTitle: "Explore the implementation",
      read: "Read the project-specific documentation and source structure.",
      review: "Review the verification approach and local quality gates.",
      history: "Use the repository history to follow incremental development.",
      notice: "This is a personal demonstration project, separate from professional employment experience. It contains no employer-confidential information, credentials or production data."
    },
    es: {
      projects: "Proyectos",
      footer: "Demostraciones personales de ingeniería. Son independientes de la experiencia profesional y no contienen información confidencial de empleadores, credenciales ni datos de producción.",
      exploreProjects: "Explorar proyectos",
      projectCount: `${projects.length} proyectos`,
      viewSource: "Ver código y documentación",
      allProjects: "Todos los proyectos",
      stack: "Tecnologías",
      verification: "Verificación",
      scope: "Alcance",
      personal: "Demostración personal de ingeniería",
      architecture: "Arquitectura",
      boundaries: "Límites intencionados",
      implementation: "Los detalles de implementación, las instrucciones de ejecución y los artefactos de apoyo se mantienen en la carpeta fuente del proyecto.",
      evidence: "Evidencia de ingeniería",
      implementationTitle: "Explorar la implementación",
      read: "Lee la documentación específica y la estructura del código fuente.",
      review: "Revisa el enfoque de verificación y los controles locales de calidad.",
      history: "Usa el historial del repositorio para seguir el desarrollo incremental.",
      notice: "Este es un proyecto de demostración personal, independiente de la experiencia profesional. No contiene información confidencial de empleadores, credenciales ni datos de producción."
    }
  };
  const requestedLanguage = new URLSearchParams(window.location.search).get("lang");
  let language = requestedLanguage === "es" || requestedLanguage === "en" ? requestedLanguage : localStorage.getItem("portfolio-language") || (navigator.language.startsWith("es") ? "es" : "en");
  const t = () => copy[language];
  const setLanguage = value => {
    language = value;
    localStorage.setItem("portfolio-language", value);
    if (requestedLanguage) {
      const url = new URL(window.location.href);
      url.searchParams.set("lang", value);
      window.history.replaceState(null, "", url);
    }
    render();
  };
  const languageQuery = () => requestedLanguage || projectSlug ? `?lang=${language}` : "";
  const portfolioUrl = () => `${root}/${languageQuery()}`;
  const oneStream = projects.find(p => p.slug === "onestream-workspace-assemblies");
  const linkedIn = "https://www.linkedin.com/in/alejandro-alfonso-a-028949a7/";
  const tr = (es, en) => language === "es" ? es : en;
  const paths = {
    up: "M5 19 19 5M6 5h13v13",
    left: "M20 12H4M11 5l-7 7 7 7",
    grid: "M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z",
    right: "M4 12h16M13 5l7 7-7 7",
    down: "M12 3v17m-7-7 7 7 7-7",
    report: "M4 3h16v18H4zM8 16v-3m4 3V7m4 9v-6",
    code: "M7 6l-6 6 6 6M17 6l6 6-6 6M14 3l-4 18",
  };
  const icon = key => `<svg class="icon" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="${paths[key]}"/></svg>`;
  const contacts = () => `<div class="socials">
    <a href="${repository}" aria-label="GitHub" title="GitHub"><svg class="icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .8a11.5 11.5 0 0 0-3.63 22.41c.58.1.79-.25.79-.55v-2.14c-3.2.7-3.88-1.36-3.88-1.36-.53-1.33-1.29-1.69-1.29-1.69-1.04-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.02 1.76 2.69 1.26 3.35.96.1-.74.4-1.26.73-1.55-2.55-.29-5.23-1.27-5.23-5.68 0-1.25.45-2.28 1.19-3.09-.12-.29-.51-1.46.11-3.05 0 0 .97-.31 3.16 1.18a11 11 0 0 1 5.76 0c2.2-1.49 3.16-1.18 3.16-1.18.63 1.59.23 2.76.12 3.05.74.81 1.18 1.84 1.18 3.09 0 4.42-2.69 5.39-5.25 5.67.42.36.78 1.06.78 2.14v3.16c0 .31.21.66.8.55A11.5 11.5 0 0 0 12 .8Z"/></svg></a>
    <a href="${linkedIn}" aria-label="LinkedIn" title="LinkedIn"><svg class="icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" d="M3 1h18q2 0 2 2v18q0 2-2 2H3q-2 0-2-2V3q0-2 2-2Zm1.2 8.3V20h3.4V9.3ZM5.9 4a1.94 1.94 0 1 0 0 3.88A1.94 1.94 0 0 0 5.9 4ZM10 9.3V20h3.3v-5.3c0-1.4.3-2.8 2-2.8s1.8 1.6 1.8 2.9V20h3.3v-5.9c0-2.9-.6-5.1-4-5.1-1.6 0-2.7.9-3.2 1.7V9.3Z"/></svg></a>
  </div>`;

  const projectUrl = p => `${root}/projects/${p.slug}/${languageQuery()}`;
  const demoUrl = `${root}/projects/${oneStream.slug}/${oneStream.demo}`;
  const header = () => `<header class="site-header"><div class="shell topbar">
    <a class="brand" href="${portfolioUrl()}"><span class="monogram" aria-hidden="true">A<b>#</b></span><span class="brand-name">Alex Arceo</span></a>
    <nav class="nav" aria-label="${tr('Navegación principal','Main navigation')}">
      <a href="${portfolioUrl()}" ${!projectSlug ? 'aria-current="page"' : ''}>${tr("Inicio", "Home")}</a>
      <a href="${projectUrl(oneStream)}" ${projectSlug === oneStream.slug ? 'aria-current="page"' : ''}>OneStream</a>
      <a href="${portfolioUrl()}#projects" ${projectSlug && projectSlug !== oneStream.slug ? 'aria-current="page"' : ''}>${t().projects}</a>
    </nav>
    <div class="tools">${contacts()}
      <div class="language-switch" role="group" aria-label="${tr('Idioma','Language')}">
        ${['es','en'].map(code => `<button class="${language === code ? 'active' : ''}" aria-pressed="${language === code}" lang="${code}" type="button" data-language="${code}">${code.toUpperCase()}</button>`).join('<span aria-hidden="true">/</span>')}
      </div>
    </div>
  </div></header>`;

  // Lines sweep behind the portrait, leaving a quiet area for the introduction.
  const engraving = () => `<svg class="hero-art" viewBox="0 0 960 500" preserveAspectRatio="none" fill="none" aria-hidden="true">
    <defs>
      <linearGradient id="wave"><stop stop-color="#93b9ec" stop-opacity="0"/><stop offset=".36" stop-color="#76a4e7" stop-opacity=".38"/><stop offset=".76" stop-color="#96b8e3" stop-opacity=".42"/><stop offset="1" stop-color="#95baf1" stop-opacity=".12"/></linearGradient>
      <linearGradient id="brass"><stop stop-color="#f8d08e" stop-opacity="0"/><stop offset=".45" stop-color="#f8d08e" stop-opacity=".64"/><stop offset="1" stop-color="#edd7aa" stop-opacity=".28"/></linearGradient>
    </defs>
    ${Array.from({length: 34},(_,i) => `<path stroke="url(#wave)" stroke-width=".75" d="M0 ${460+i*2} C305 ${500-i*8}, 372 ${85+i*12}, 648 ${300+i*3} S854 ${20+i*14}, 995 ${66+i*7}"/>`).join('')}
    ${Array.from({length: 6},(_,i) => `<path stroke="url(#brass)" stroke-width="${i===0?1.5:.65}" d="M0 ${485+i*3} C350 ${445-i*12}, 321 ${145+i*15}, 598 ${300+i*5} S865 ${157+i*6}, 990 ${158+i*3}"/>`).join('')}
  </svg>`;

  const tags = stack => `<div class="tags">${stack.map(item => `<span class="tag">${escape(item)}</span>`).join("")}</div>`;
  const footer = () => `<footer class="footer"><div class="shell"><p>${projectSlug ? t().notice : t().footer}</p>${contacts()}</div></footer>`;

  // Generated from the project 12 C# model by tools/OneStreamPreview.
  const results = [{"period":"2026M1","monthly":{"actual":46100,"budget":36500},"ytd":{"actual":46100,"budget":36500}},{"period":"2026M2","monthly":{"actual":36900,"budget":39000},"ytd":{"actual":83000,"budget":75500}},{"period":"2026M3","monthly":{"actual":47600,"budget":41500},"ytd":{"actual":130600,"budget":117000}}];
  let view = "monthly";
  let selected = results.length - 1;
  const money = n => new Intl.NumberFormat(tr("es-ES","en-IE"), {style:"currency",currency:"EUR", useGrouping:"always", maximumFractionDigits:0}).format(n);
  function chart() {
    const months = tr(["Ene", "Feb", "Mar"], ["Jan", "Feb", "Mar"]);
    const period = i => view === "monthly" || i === 0 ? months[i] : months[0] + "–" + months[i];
    const {actual,budget} = results[selected][view];
    const scale = Math.max(...results.flatMap(r => [r[view].actual, r[view].budget]));
    const variance = actual - budget;
    const label = tr("Resultado operativo","Operating result");
    const plan = tr("Presupuesto","Budget");
    const actualText = tr("Real","Actual");
    const summary = i => `${period(i)}: ${actualText} ${money(results[i][view].actual)}, ${plan} ${money(results[i][view].budget)}`;
    return `<section class="financial" aria-label="${label}">
      <div class="chart-head">
        <h3>${icon('report')}${label}</h3>
        <div class="periods" role="group" aria-label="${tr('Período','Reporting period')}">
          <button type="button" data-view="monthly" aria-pressed="${view==='monthly'}">${tr("Mensual","Monthly")}</button>
          <button type="button" data-view="ytd" aria-pressed="${view==='ytd'}">${tr("Acumulado","YTD")}</button>
        </div>
      </div>
      <div class="plot">
        <div class="amount" aria-live="polite" aria-atomic="true">
          <span>${period(selected)} 2026</span>
          <strong>${money(actual)}</strong>
          <small>${plan}: ${money(budget)}</small>
          <b class="${variance < 0 ? "negative" : ""}">${variance>0 ? "+" : ""}${money(variance)}</b>
        </div>
        <div class="bars" role="group" aria-label="${tr('Selecciona el mes','Select month')}">
          ${results.map((r,i) => `<button type="button" data-month="${i}" aria-pressed="${i===selected}" aria-label="${summary(i)}" title="${summary(i)}">
            <span class="column-pair"><i style="height:${100*r[view].actual/scale}%"></i><i style="height:${100*r[view].budget/scale}%"></i></span>
            <span>${months[i]}</span></button>`).join("")}
        </div>
      </div>
      <div class="chart-meta"><span>${tr("Datos ficticios","Sample data")} · EUR</span><div><span>${actualText}</span><span>${plan}</span></div></div>
    </section>`;
  }
  app.addEventListener("click", event => {
    const trigger = event.target.closest("[data-view], [data-month]");
    if (!trigger) return;
    if (trigger.dataset.view) view = trigger.dataset.view;
    else selected = Number(trigger.dataset.month);
    const panel = trigger.closest(".preview");
    const query = trigger.dataset.view ? `[data-view="${view}"]` : `[data-month="${selected}"]`;
    panel.innerHTML = chart();
    panel.querySelector(query).focus({preventScroll:true});
  });

  function spotlight() {
    return `<section class="spotlight" id="onestream"><div class="shell feature-inner">
      <div>
        <p class="eyebrow">${tr("Proyecto destacado","Featured project")}</p>
        <h2><a href="${projectUrl(oneStream)}">OneStream <span>Workspace Assemblies</span></a></h2>
        <p class="intro">${tr("Informes financieros en C# y Cube Views dinámicas. Compara el resultado operativo con el presupuesto mes a mes o en el acumulado del trimestre.", "C# financial reports and dynamic Cube Views. Compare operating results with budget by month or across the first quarter.")}</p>
        <div class="actions">
          <a class="button" href="${demoUrl}">${tr("Informe T1","Q1 report")}${icon('up')}</a>
          <a class="text-link" href="${projectUrl(oneStream)}">${tr("Ver proyecto","View project")}${icon('right')}</a>
          <a class="text-link source" href="${oneStream.repository}">${icon("code")}${tr("Código","Code")}</a>
        </div>
      </div>
      <div class="preview">${chart()}</div>
    </div></section>`;
  }

  function projectHeader(project) {
    const preview = project === oneStream;
    const source = project.repository || `${repository}/tree/main/${project.source}`;
    return `<section class="hero"${preview ? ' id="onestream"' : ''}>
      ${engraving()}
      <div class="shell project-hero${preview ? ' with-preview' : ''}">
        <div>
          <p class="eyebrow">${tr("Proyecto","Project")} ${project.number}</p>
          <h1>${escape(project.name)}</h1>
          <p class="intro">${escape(tr(project.focusEs,project.focus))}</p>
          <div class="actions">
            <a class="button primary" href="${source}">${t().viewSource}${icon("up")}</a>
            ${preview
              ? `<a class="button" href="${demoUrl}">${tr("Informe T1","Q1 report")}${icon("report")}</a>`
              : `<a class="button" href="#details">${tr("Ver detalles","View details")}${icon("down")}</a>`}
          </div>
        </div>
        ${preview
          ? `<div class="preview">${chart()}</div>`
          : `<span class="project-mark" aria-hidden="true">${project.number}</span>`}
      </div>
    </section>`;
  }

  function projectNavigation(project) {
    const index = projects.indexOf(project);
    const previous = projects[(index + projects.length - 1) % projects.length];
    const next = projects[(index + 1) % projects.length];
    return `<nav class="shell project-nav" aria-label="${tr('Navegación entre proyectos','Project navigation')}">
      <a rel="prev" href="${projectUrl(previous)}">
        <span class="number">${icon("left")}${tr("Anterior","Previous")} · ${previous.number}</span>
        ${escape(previous.name)}
      </a>
      <a class="text-link" href="${portfolioUrl()}#projects">${icon("grid")}${t().allProjects}</a>
      <a rel="next" href="${projectUrl(next)}">
        <span class="number">${tr("Siguiente","Next")} · ${next.number}${icon("right")}</span>
        ${escape(next.name)}
      </a>
    </nav>`;
  }
  const categories = [
    {name:["Todos","All"], ids:projects.map(p=>p.number)},
    {name:["Finanzas","Finance"], ids:["12","04","06"]},
    {name:["IA y automatización","AI & automation"], ids:["02","05","08","09","10","11"]},
    {name:["APIs y datos","APIs & data"], ids:["01","03","04","05","07","08"]}
  ];
  let filter = 0;
  const projectCount = () => filter === 0 ? t().projectCount : tr(
    `${categories[filter].ids.length} de ${projects.length} proyectos`,
    `${categories[filter].ids.length} of ${projects.length} projects`
  );
  const catalog = () => projects.filter(p=>categories[filter].ids.includes(p.number)).map(p=>`<a class="card" href="${projectUrl(p)}">
    <span class="number">${p.number} ${icon('up')}</span>
    <h3>${escape(p.name)}</h3>
    <p>${escape(tr(p.focusEs,p.focus))}</p>
    ${tags(p.stack)}
  </a>`).join("");
  app.addEventListener("click", event => {
    const control = event.target.closest("[data-filter]");
    if (!control) return;
    filter = Number(control.dataset.filter);
    app.querySelector(".count").textContent = projectCount();
    app.querySelectorAll("[data-filter]").forEach(b=>b.setAttribute("aria-pressed", String(b===control)));
    app.querySelector(".project-grid").innerHTML = catalog();
  });

  const render = () => {
    document.documentElement.lang = language;
    document.title = language === "es" ? "Alex Arceo | Portfolio de ingeniería" : "Alex Arceo | Engineering Portfolio";
    if (!projectSlug) {
      app.innerHTML = `${header()}
        <section class="hero">
          ${engraving()}
          <div class="shell hero-inner">
            <div class="hero-copy">
              <p class="eyebrow">${tr("Ingeniería de software","Software engineering")}</p>
              <h1>Alex Arceo<span>.</span></h1>
              <p class="expertise">C#<i></i>.NET<i></i>${tr("IA","AI")}<i></i>OneStream</p>
              <p class="intro">${tr("Desarrollo APIs con .NET, automatizo procesos con IA y creo informes financieros en OneStream con C#.", "I build .NET APIs, automate workflows with AI and develop financial reports in OneStream with C#.")}</p>
              <div class="actions">
                <a class="button primary" href="#projects">${t().exploreProjects}${icon('down')}</a>
                <a class="button" href="#onestream">${tr("Ver OneStream","Explore OneStream")}${icon('right')}</a>
              </div>
            </div>
            <div class="portrait"><span class="crop"><img src="${root}/assets/profile-stack.jpg?v=7df69a9" width="1254" height="1254" alt="Alex Arceo" /></span></div>
          </div>
        </section>
        ${spotlight()}
        <section class="shell section" id="projects">
          <div class="section-head">
            <div><p class="eyebrow">Portfolio</p><h2 class="count">${projectCount()}</h2></div>
            <div class="filters" role="group" aria-label="${tr('Filtrar proyectos', 'Filter projects')}">
              ${categories.map((c,i)=>`<button type="button" data-filter="${i}" aria-pressed="${filter===i}">${tr(...c.name)}</button>`).join("")}
            </div>
          </div>
          <div class="project-grid" aria-live="polite">${catalog()}</div>
        </section>${footer()}`;
      bindLanguageSelector();
      return;
    }

    const project = projects.find(item => item.slug === projectSlug);
    if (!project) { window.location.replace(`${root}/`); return; }
    document.title = `${project.name} | Alex Arceo`;
    const architecture = language === "es" ? project.architectureEs : project.architecture;
    const evidence = language === "es" ? project.evidenceEs : project.evidence;
    const details = (language === "es" ? project.detailsEs : project.details) || t();
    const steps = details.steps || [t().read, t().review, t().history];
    app.innerHTML = `${header()}
      ${projectHeader(project)}
      <section class="spotlight" id="details">
        <div class="shell facts">
          <article class="fact"><strong>${t().stack}</strong><span>${escape(project.stack.join(" · "))}</span></article>
          <article class="fact"><strong>${t().verification}</strong><span>${escape(evidence)}</span></article>
          <article class="fact"><strong>${t().scope}</strong><span>${t().personal}</span></article>
        </div>
      </section>
      <section class="shell section details">
        <div>
          <p class="eyebrow">${t().architecture}</p>
          <h2>${escape(details.boundaries)}</h2>
          <p>${escape(architecture)}</p>
          <p>${escape(details.implementation)}</p>
        </div>
        <div>
          <p class="eyebrow">${t().evidence}</p>
          <h2>${escape(details.implementationTitle)}</h2>
          <ul>${steps.map(step => `<li>${escape(step)}</li>`).join("")}</ul>
        </div>
      </section>
      ${project === oneStream ? `<div class="shell paths">
        <a href="${repository}/tree/main/${oneStream.source}">${tr("Proyecto 12 en el portfolio","Project 12 in the portfolio")} ${icon("up")}</a>
        <a href="${oneStream.repository}/blob/main/workspace/WsAssemblyFactory.cs">WsAssemblyFactory.cs ${icon("up")}</a>
        <a href="${oneStream.repository}/blob/main/docs/dynamic-views.md">Dynamic Cube Views ${icon("up")}</a>
      </div>` : ""}
      ${projectNavigation(project)}${footer()}`;
    bindLanguageSelector();
  };
  const bindLanguageSelector = () => document.querySelectorAll("[data-language]").forEach(button => button.addEventListener("click", () => setLanguage(button.dataset.language)));
  render();
})();
