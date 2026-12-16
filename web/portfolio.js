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
    { slug: "aspnet-core-api", number: "01", name: "ASP.NET Core API", focus: "An ASP.NET Core API for creating and retrieving deliveries, with input validation and a health check.", focusEs: "Una API de ASP.NET Core para crear y consultar entregas, con validación y un endpoint de estado.", stack: ["C#", "ASP.NET Core", "xUnit"], architecture: "The API validates delivery names before creating a record and returns a 404 for an unknown identifier.", architectureEs: "La API valida el nombre de la entrega antes de crearla y responde con un 404 si se busca un identificador desconocido.", evidence: "Release build and xUnit API integration tests", evidenceEs: "Compilación Release y pruebas de integración de API con xUnit", source: "01-aspnet-core-api" },
    { slug: "ai-workflow-integration", number: "02", name: "AI Workflow Integration", focus: "A .NET API that checks which tools an AI workflow would be allowed to use.", focusEs: "Una API .NET que comprueba qué herramientas podría usar un flujo de IA.", stack: [".NET", "REST APIs", "AI integration"], architecture: "A registry defines which operations are allowed. The orchestrator removes duplicate requests before checking permissions.", architectureEs: "Un registro define las operaciones permitidas. El orquestador elimina las peticiones duplicadas antes de comprobar los permisos.", evidence: "Release build in CI", evidenceEs: "Compilación Release en CI", source: "02-ai-workflow-integration" },
    { slug: "blazor-delivery-dashboard", number: "03", name: "Blazor Delivery Dashboard", focus: "A Blazor dashboard that tracks work status using sample data.", focusEs: "Un panel de Blazor para consultar el estado de las tareas con datos de ejemplo.", stack: ["Blazor", "C#", "Razor"], architecture: "A C# service supplies sample records to the Blazor components.", architectureEs: "Un servicio de C# proporciona los datos de ejemplo a los componentes de Blazor.", evidence: "Release build in CI", evidenceEs: "Compilación Release en CI", source: "03-blazor-delivery-dashboard" },
    { slug: "intelligent-commerce-platform", number: "04", name: "Intelligent Commerce Platform", focus: "A payments API that handles retries without duplicating payments and explains why a transaction was declined.", focusEs: "Una API de pagos que evita duplicados al reintentar una operación y explica por qué se rechazó un pago.", stack: [".NET 10", "EF Core", "PostgreSQL", "Docker"], architecture: "The API checks the request key before creating a payment. Risk rules, database access and signed webhooks are separate concerns.", architectureEs: "La API comprueba la clave de la solicitud antes de crear un pago. Las reglas de riesgo, el acceso a datos y los webhooks firmados se gestionan por separado.", evidence: "Executable domain tests, Compose and Kubernetes validation", evidenceEs: "Pruebas de dominio ejecutables y validación de Compose y Kubernetes", source: "04-intelligent-commerce-platform" },
    { slug: "agentic-knowledge-hub", number: "05", name: "Agentic Knowledge Hub", focus: "A search service that retrieves supporting passages and checks whether an action needs approval.", focusEs: "Un servicio que recupera fragmentos de documentos y comprueba si una acción necesita autorización.", stack: ["RAG", "Python", ".NET", "pgvector"], architecture: "Retrieval, evaluation and approval boundaries are independently testable rather than hidden inside a chat interface.", architectureEs: "Los límites de recuperación, evaluación y aprobación son comprobables de forma independiente, sin quedar ocultos en una interfaz de chat.", evidence: "Executable Python, safety, workflow and retrieval tests", evidenceEs: "Pruebas ejecutables de Python, seguridad, flujos y recuperación", source: "05-agentic-knowledge-hub" },
    { slug: "commerce-companion", number: "06", name: "Commerce Companion", focus: "A .NET MAUI client that validates payment requests before sending them to the commerce API.", focusEs: "Una aplicación .NET MAUI que valida las solicitudes de pago antes de enviarlas a la API.", stack: [".NET MAUI", "C#", "HTTP"], architecture: "Client validation and API communication stay separated from the commerce service itself.", architectureEs: "La validación del cliente y la comunicación con la API permanecen separadas del propio servicio de comercio.", evidence: "Windows release build in CI", evidenceEs: "Compilación Release para Windows en CI", source: "06-commerce-companion" },
    { slug: "industrial-telemetry-platform", number: "07", name: "Industrial Telemetry Platform", focus: "A Blazor dashboard that tracks simulated equipment events received over MQTT.", focusEs: "Un panel de Blazor que muestra eventos de equipos simulados recibidos por MQTT.", stack: ["MQTT", "Blazor", "C#", "Docker"], architecture: "Telemetry ingestion, persistence and operations visibility are represented as distinct platform responsibilities.", architectureEs: "La ingesta de telemetría, la persistencia y la visibilidad operativa se representan como responsabilidades diferenciadas de plataforma.", evidence: "Executable rules and persistence tests", evidenceEs: "Reglas ejecutables y pruebas de persistencia", source: "07-industrial-telemetry-platform" },
    { slug: "ai-automation-backend", number: "08", name: "AI Automation Backend", focus: "An API that classifies requests, cites supporting documents and asks for approval before external notifications.", focusEs: "Una API que clasifica solicitudes, cita documentos y pide autorización antes de enviar avisos externos.", stack: [".NET 10", "FastAPI", "OpenTelemetry", "PostgreSQL"], architecture: "The API, agent workflow, neural-routing service and operational telemetry are deliberately separated.", architectureEs: "La API, el flujo de agentes, el servicio de enrutamiento neuronal y la telemetría operativa están separados deliberadamente.", evidence: "Executable .NET and Python tests plus Compose topology", evidenceEs: "Pruebas ejecutables .NET y Python, además de topología Compose", source: "08-ai-automation-backend" },
    { slug: "ai-workflow-control-center", number: "09", name: "AI Workflow Control Center", focus: "A dashboard that shows operators where a request will go, why and who needs to approve it.", focusEs: "Un panel que explica al operador adónde se dirige una solicitud, por qué y qué aprobaciones requiere.", stack: ["ASP.NET Core MVC", "Razor", "C#"], architecture: "Strongly typed views make planning decisions and approval requirements visible to operators.", architectureEs: "Las vistas fuertemente tipadas hacen visibles para los operadores las decisiones de planificación y los requisitos de aprobación.", evidence: "Release build and executable planning tests", evidenceEs: "Compilación Release y pruebas ejecutables de planificación", source: "09-ai-workflow-control-center" },
    { slug: "field-assistant-blazor-hybrid", number: "10", name: "Field Assistant · Blazor Hybrid", focus: "A Blazor Hybrid client that shows sources for agent responses and queues work offline without storing access tokens in the queue.", focusEs: "Un cliente Blazor Hybrid que muestra las fuentes de cada respuesta y, sin conexión, guarda las tareas sin incluir credenciales en la cola.", stack: [".NET MAUI", "Blazor Hybrid", "C#"], architecture: "Transient authentication, endpoint validation and offline handling are isolated in a reusable client core.", architectureEs: "La autenticación transitoria, la validación de endpoints y el manejo sin conexión se aíslan en un núcleo de cliente reutilizable.", evidence: "Windows release build and executable core tests", evidenceEs: "Compilación Release para Windows y pruebas ejecutables del núcleo", source: "10-field-assistant-blazor-hybrid" },
    { slug: "power-platform-service-requests", number: "11", name: "Power Platform Service Requests", focus: "A service request design with a Power Apps form, SharePoint records and a Power Automate routing flow.", focusEs: "Diseño de un proceso de solicitudes con un formulario de Power Apps, registros en SharePoint y un flujo de asignación en Power Automate.", stack: ["Power Apps", "SharePoint", "Power Automate", "Copilot Studio"], architecture: "Power Fx validates the form, SharePoint stores requests and the flow routes them. The design includes optional triage in Copilot Studio.", architectureEs: "Power Fx valida el formulario, SharePoint guarda las solicitudes y el flujo las asigna. El diseño incluye una clasificación opcional con Copilot Studio.", evidence: "Offline schema and secret-safety validation", evidenceEs: "Validación sin conexión de esquemas y seguridad de secretos", source: "11-power-platform-service-requests" }
  ];

  const projectDetails = {
    "01": {
      details: {
        boundaries: "Creating and retrieving a delivery",
        implementation: "The API returns the address of each new delivery. It stores records in memory, so restarting the app restores the two sample entries.",
        implementationTitle: "HTTP responses",
        steps: [
          "In Program.cs, follow POST /api/deliveries from name validation to the 201 response.",
          "Try a blank name, then a valid one. Expect 400 first, then follow the Location header to retrieve the record.",
          "HealthEndpointTests.cs checks /health with xUnit. The delivery cases above are manual checks."
        ]
      },
      detailsEs: {
        boundaries: "Alta y consulta de entregas",
        implementation: "La API devuelve la dirección de cada nueva entrega. Guarda los datos en memoria, así que al reiniciar solo quedan los dos registros de ejemplo.",
        implementationTitle: "Respuestas HTTP",
        steps: [
          "En Program.cs, sigue POST /api/deliveries desde la validación del nombre hasta la respuesta 201.",
          "Prueba con un nombre en blanco y luego con uno válido. El primero devuelve 400; con el segundo, abre la dirección de la cabecera Location.",
          "HealthEndpointTests.cs comprueba /health con xUnit. Las pruebas de entregas anteriores son manuales."
        ]
      }
    },
    "02": {
      details: {
        boundaries: "Which tools can run?",
        implementation: "The API returns one decision per distinct tool. This demo evaluates permissions without calling a model or executing the tools.",
        implementationTitle: "One request, two decisions",
        steps: [
          "In Program.cs, compare the tool registry with the steps built by WorkflowOrchestrator.",
          "Call POST /api/workflows/run with an objective and the tools jobs.score, JOBS.SCORE and mail.send.",
          "Check the response against docs/architecture.md: one approved scoring step and one blocked mail step."
        ]
      },
      detailsEs: {
        boundaries: "¿Qué herramientas se permiten?",
        implementation: "La API devuelve una decisión por herramienta. La demo evalúa permisos sin llamar a un modelo ni ejecutar las herramientas.",
        implementationTitle: "Una petición, dos decisiones",
        steps: [
          "En Program.cs, compara la lista de herramientas permitidas con los pasos que genera WorkflowOrchestrator.",
          "Envía un objetivo a POST /api/workflows/run y solicita jobs.score, JOBS.SCORE y mail.send.",
          "Contrasta la respuesta con docs/architecture.md: un único paso de puntuación aprobado y el envío de correo bloqueado."
        ]
      }
    },
    "03": {
      details: {
        boundaries: "From status data to progress bars",
        implementation: "One Blazor component renders all three project cards. The service supplies fixed examples, so progress does not reflect live project activity.",
        implementationTitle: "How the cards are built",
        steps: [
          "Find the three sample values in DeliveryService.cs: 65%, 45% and 35%.",
          "Follow GetItems in Home.razor to see how each value feeds a native progress bar.",
          "Resize the page and check how the grid in app.css rearranges the cards."
        ]
      },
      detailsEs: {
        boundaries: "Del estado a la barra de progreso",
        implementation: "Un componente Blazor genera las tres tarjetas. El servicio aporta ejemplos fijos, por lo que el progreso no refleja la actividad real de los proyectos.",
        implementationTitle: "Cómo se generan las tarjetas",
        steps: [
          "Localiza los tres valores de ejemplo en DeliveryService.cs: 65 %, 45 % y 35 %.",
          "Sigue GetItems en Home.razor para ver cómo se asigna cada valor a una barra de progreso nativa.",
          "Cambia el ancho de la ventana y observa cómo la cuadrícula de app.css reorganiza las tarjetas."
        ]
      }
    },
    "04": {
      details: {
        boundaries: "What happens on a retry?",
        implementation: "The service looks up the payment key before requesting authorisation. The tests use a simulated gateway and in-memory storage, so no funds move.",
        implementationTitle: "Payment and risk tests",
        steps: [
          "Trace the existing-payment branch in CommerceDomain.cs.",
          "In Commerce.Domain.Tests, two successive calls with the same key return the same payment ID.",
          "Compare the €99 approval with the €1,500 decline that combines a new device and a high transaction rate."
        ]
      },
      detailsEs: {
        boundaries: "¿Qué ocurre al reintentar un pago?",
        implementation: "El servicio busca la clave del pago antes de solicitar autorización. Las pruebas usan una pasarela simulada y almacenamiento en memoria, sin mover dinero.",
        implementationTitle: "Pruebas de pagos y riesgo",
        steps: [
          "En CommerceDomain.cs, sigue la ruta que devuelve un pago ya registrado.",
          "En Commerce.Domain.Tests, dos llamadas consecutivas con la misma clave devuelven el mismo identificador de pago.",
          "Compara la aprobación de 99 € con el rechazo de 1.500 € por importe, dispositivo nuevo y alta frecuencia de operaciones."
        ]
      }
    },
    "05": {
      details: {
        boundaries: "Evidence and tool approvals",
        implementation: "The workflow records which sources support an answer and which actions need approval. The demo records a calendar decision without creating an event.",
        implementationTitle: "The same question, two decisions",
        steps: [
          "In AgentWorkflow.cs, compare the policy for knowledge.search with the one for calendar.create.",
          "In KnowledgeHub.Tests, inspect the retrieved source and the pending calendar action.",
          "Find the second run: explicit approval changes the calendar status to approved."
        ]
      },
      detailsEs: {
        boundaries: "Fuentes y permisos del agente",
        implementation: "El flujo registra las fuentes de la respuesta y las acciones que requieren aprobación. La demo registra la decisión sobre el calendario sin crear un evento.",
        implementationTitle: "Dos ejecuciones de la misma consulta",
        steps: [
          "En AgentWorkflow.cs, compara las reglas de knowledge.search y calendar.create.",
          "En KnowledgeHub.Tests, localiza la fuente recuperada y la acción de calendario pendiente.",
          "Revisa la segunda ejecución: la aprobación explícita cambia el estado de la acción a approved."
        ]
      }
    },
    "06": {
      details: {
        boundaries: "From a MAUI form to a payment",
        implementation: "The app sends an order ID, amount and currency to a separate test API. It displays the risk decision it receives and never asks for card details.",
        implementationTitle: "Before and after submission",
        steps: [
          "Open MainPage.xaml and locate the sample order for €129.99.",
          "In MainPage.xaml.cs, see why a zero amount stops the request before it reaches the API.",
          "Follow the POST in CommerceClient.cs. Each submission generates a new idempotency key."
        ]
      },
      detailsEs: {
        boundaries: "Del formulario MAUI al pago",
        implementation: "La aplicación envía el identificador de pedido, el importe y la divisa a una API de pruebas independiente. Muestra la decisión de riesgo sin pedir datos de tarjeta.",
        implementationTitle: "Antes y después del envío",
        steps: [
          "En MainPage.xaml, localiza el pedido de ejemplo de 129,99 €.",
          "En MainPage.xaml.cs, comprueba por qué un importe de cero impide enviar la solicitud.",
          "Sigue la petición POST en CommerceClient.cs. Cada envío genera una clave de idempotencia nueva."
        ]
      }
    },
    "07": {
      details: {
        boundaries: "From sensor readings to alerts",
        implementation: "The simulator produces temperature, vibration and pressure readings. The tests publish them locally to an in-memory store without using an MQTT broker.",
        implementationTitle: "Thresholds and timestamps",
        steps: [
          "Find the warning and critical thresholds in TelemetryDomain.cs.",
          "Compare the Telemetry.Tests cases: 72 °C triggers a warning, while 13 mm/s of vibration triggers a critical alert.",
          "Check that the stored event retains its ID and uses a UTC timestamp."
        ]
      },
      detailsEs: {
        boundaries: "De la lectura a la alerta",
        implementation: "El simulador genera lecturas de temperatura, vibración y presión. Las pruebas las guardan en memoria mediante un publicador local, sin intermediario MQTT.",
        implementationTitle: "Umbrales y marcas de tiempo",
        steps: [
          "Busca los umbrales de aviso y alerta crítica en TelemetryDomain.cs.",
          "Compara los casos de Telemetry.Tests: una temperatura de 72 °C genera un aviso y una vibración de 13 mm/s activa la alerta crítica.",
          "Comprueba que el evento guardado conserva su identificador y registra la hora en UTC."
        ]
      }
    },
    "08": {
      details: {
        boundaries: "Rules or a Python classifier?",
        implementation: "The API uses rules by default. The Python classifier is optional, and the .NET workflow tests run without it or an external language model.",
        implementationTitle: "Comparing the two routes",
        steps: [
          "In Program.cs, find how Routing:Provider selects the intent classifier.",
          "In AiAutomation.Tests, an incident question routes to support and a notification waits for approval.",
          "Compare the Python cases in test_domain.py: invoice queries map to finance and incidents to support."
        ]
      },
      detailsEs: {
        boundaries: "¿Reglas o clasificador en Python?",
        implementation: "La API usa reglas por defecto. El clasificador en Python es opcional; las pruebas del flujo en .NET funcionan sin él y sin un modelo de lenguaje externo.",
        implementationTitle: "Dos formas de clasificar",
        steps: [
          "En Program.cs, busca cómo Routing:Provider selecciona el clasificador de intención.",
          "En AiAutomation.Tests, una incidencia se deriva a soporte y una notificación queda pendiente de aprobación.",
          "Compara los casos de Python en test_domain.py: las facturas van a finanzas y las incidencias, a soporte."
        ]
      }
    },
    "09": {
      details: {
        boundaries: "When does a plan need approval?",
        implementation: "The planner chooses a route from keywords and flags confidential data or external writes for review. It proposes steps without executing them.",
        implementationTitle: "Two planning scenarios",
        steps: [
          "In WorkflowPlanner.cs, follow the conditions that set RequiresApproval.",
          "In AiControlCenter.Tests, the read-only request for internal data includes a redaction control but needs no approval.",
          "Compare the invoice request: the plan puts the external update on hold."
        ]
      },
      detailsEs: {
        boundaries: "¿Cuándo hace falta aprobación?",
        implementation: "El planificador elige la ruta por palabras clave y exige revisión si hay datos confidenciales o escrituras externas. Propone los pasos sin ejecutarlos.",
        implementationTitle: "Dos escenarios de planificación",
        steps: [
          "En WorkflowPlanner.cs, revisa las condiciones que determinan el valor de RequiresApproval.",
          "En AiControlCenter.Tests, la consulta interna de solo lectura exige ocultar datos sensibles, pero no requiere aprobación.",
          "Compara el caso de la factura: el plan deja en espera la actualización del sistema externo."
        ]
      }
    },
    "10": {
      details: {
        boundaries: "Queuing prompts offline",
        implementation: "The app holds prompts in memory while offline. Pending messages survive a connection loss but not an app restart.",
        implementationTitle: "Queue order and destination",
        steps: [
          "In PromptOutbox.cs, see how each prompt keeps only one copy of each requested tool.",
          "In FieldAssistant.Core.Tests, the first message leaves the queue and the second remains available.",
          "Check the endpoint tests: local HTTP is allowed, but a remote HTTP address is rejected."
        ]
      },
      detailsEs: {
        boundaries: "Cola de mensajes sin conexión",
        implementation: "La aplicación guarda los mensajes pendientes en memoria. La cola se conserva al perder la conexión, pero se vacía al reiniciar la aplicación.",
        implementationTitle: "Orden de envío y destino",
        steps: [
          "En PromptOutbox.cs, revisa cómo se eliminan las herramientas repetidas de cada mensaje.",
          "En FieldAssistant.Core.Tests, el primer mensaje sale de la cola y el segundo sigue disponible.",
          "Revisa las pruebas de conexión: se admite HTTP en localhost y se rechaza para direcciones remotas."
        ]
      }
    },
    "11": {
      details: {
        boundaries: "Assignment and request history",
        implementation: "The flow specification links each assignment to a run ID. It can be checked offline, but the connections and actions still need configuration in Power Platform.",
        implementationTitle: "Following a high-impact request",
        steps: [
          "In request-intake.definition.json, follow the high-impact rule to its priority and owner team.",
          "Trace the notification failure path to the AutomationFailed history entry.",
          "In test_artifacts.py, check that the history schema requires WorkflowRunId and accepts that event type."
        ]
      },
      detailsEs: {
        boundaries: "Asignación e historial de solicitudes",
        implementation: "El diseño vincula cada asignación con un identificador de ejecución. Las pruebas funcionan sin conexión; para usar el flujo hay que configurar las conexiones y acciones en Power Platform.",
        implementationTitle: "Una solicitud de alto impacto",
        steps: [
          "En request-intake.definition.json, sigue la regla de alto impacto hasta la prioridad y el equipo asignado.",
          "Localiza el evento AutomationFailed que el flujo prevé registrar si falla la notificación.",
          "En test_artifacts.py, comprueba que el esquema del historial exige WorkflowRunId y admite ese tipo de evento."
        ]
      }
    }
  };
  for (const project of projects) {
    const details = projectDetails[project.number];
    if (details) Object.assign(project, details);
  }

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
      evidence: "Engineering evidence",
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
      evidence: "Evidencia de ingeniería",
      notice: "Este es un proyecto de demostración personal, independiente de la experiencia profesional. No contiene información confidencial de empleadores, credenciales ni datos de producción."
    }
  };
  const initialLanguage = () => {
    const query = new URLSearchParams(window.location.search).get("lang");
    if (query === "es" || query === "en") return query;
    try {
      const saved = localStorage.getItem("portfolio-language");
      if (saved === "es" || saved === "en") return saved;
    } catch { /* Storage is optional; the language also travels in the URL. */ }
    return navigator.language.startsWith("es") ? "es" : "en";
  };
  let language = initialLanguage();
  const t = () => copy[language];
  const setLanguage = value => {
    if (value === language) return;
    const expanded = [...app.querySelectorAll(".areas details")].map(item => item.open);
    language = value;
    try { localStorage.setItem("portfolio-language", value); } catch { /* see initialLanguage */ }
    const url = new URL(window.location.href);
    url.searchParams.set("lang", value);
    window.history.replaceState(null, "", url);
    render();
    app.querySelectorAll(".areas details").forEach((item, index) => { item.open = expanded[index]; });
    app.querySelector(`[data-language="${language}"]`).focus({preventScroll:true});
  };
  const languageQuery = () => `?lang=${language}`;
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
    <a href="https://github.com/AlexArceoDeveloper" aria-label="GitHub" title="GitHub"><svg class="icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .8a11.5 11.5 0 0 0-3.63 22.41c.58.1.79-.25.79-.55v-2.14c-3.2.7-3.88-1.36-3.88-1.36-.53-1.33-1.29-1.69-1.29-1.69-1.04-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.02 1.76 2.69 1.26 3.35.96.1-.74.4-1.26.73-1.55-2.55-.29-5.23-1.27-5.23-5.68 0-1.25.45-2.28 1.19-3.09-.12-.29-.51-1.46.11-3.05 0 0 .97-.31 3.16 1.18a11 11 0 0 1 5.76 0c2.2-1.49 3.16-1.18 3.16-1.18.63 1.59.23 2.76.12 3.05.74.81 1.18 1.84 1.18 3.09 0 4.42-2.69 5.39-5.25 5.67.42.36.78 1.06.78 2.14v3.16c0 .31.21.66.8.55A11.5 11.5 0 0 0 12 .8Z"/></svg></a>
    <a href="${linkedIn}" aria-label="LinkedIn" title="LinkedIn"><svg class="icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" d="M3 1h18q2 0 2 2v18q0 2-2 2H3q-2 0-2-2V3q0-2 2-2Zm1.2 8.3V20h3.4V9.3ZM5.9 4a1.94 1.94 0 1 0 0 3.88A1.94 1.94 0 0 0 5.9 4ZM10 9.3V20h3.3v-5.3c0-1.4.3-2.8 2-2.8s1.8 1.6 1.8 2.9V20h3.3v-5.9c0-2.9-.6-5.1-4-5.1-1.6 0-2.7.9-3.2 1.7V9.3Z"/></svg></a>
  </div>`;

  const projectUrl = p => `${root}/projects/${p.slug}/${languageQuery()}`;
  const demoUrl = `${root}/projects/${oneStream.slug}/${oneStream.demo}`;
  const header = () => `<header class="site-header"><div class="shell topbar">
    <a class="brand" href="${portfolioUrl()}"><span class="monogram" aria-hidden="true">A<b>#</b></span><span class="brand-name">Alex Arceo</span></a>
    <nav class="nav" aria-label="${tr('Navegación principal','Main navigation')}">
      <a href="${portfolioUrl()}" ${!projectSlug ? 'aria-current="page"' : ''}>${tr("Inicio", "Home")}</a>
      <a href="${portfolioUrl()}#experience">${tr("Experiencia", "Experience")}</a>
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
          <a class="button" href="${demoUrl}">${tr("Informe T1 (EN)","Q1 report")}${icon('up')}</a>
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
              ? `<a class="button" href="${demoUrl}">${tr("Informe T1 (EN)","Q1 report")}${icon("report")}</a>`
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
  // Each case links to the decision in the source and to an executable check.
  const cases = [
    {
      id: "04", label: ["API de pagos","Payments API"],
      title: ["Reintentos sin pagos duplicados", "Retrying a payment without creating a duplicate"],
      decision: ["Si se pierde la respuesta de un pago, el cliente puede repetir la petición con la misma clave de idempotencia. La API devuelve el identificador original en lugar de crear otro pago.",
                 "If a client loses a payment response, it can retry with the same idempotency key. The API returns the original payment ID instead of creating another payment."],
      boundary: ["La demo compara la clave, no el importe. En producción comprobaría también el contenido de la petición para detectar conflictos.",
                 "The demo checks the key, not the amount. In production I would also compare request payloads to detect conflicts."],
      code: "src/Commerce.Api/CommerceDomain.cs#L136", test: "tests/Commerce.Domain.Tests/Program.cs#L36"
    },
    {
      id: "08", label: ["Agentes de IA","AI agents"],
      title: ["Qué puede decidir un agente", "Where an agent’s authority ends"],
      decision: ["La política de permisos vive en el backend, fuera del modelo. Consultar documentos está permitido, enviar un aviso externo requiere aprobación y borrar datos está bloqueado.",
                 "The backend owns the permission policy, independently of the model. Document lookup is allowed, an external notification needs approval, and deletion is blocked."],
      boundary: ["La prueba verifica las tres decisiones sin enviar avisos ni modificar datos externos.",
                 "The test checks all three decisions without sending notifications or changing external data."],
      code: "src/AiAutomation.Api/Domain.cs#L74", test: "tests/AiAutomation.Tests/Program.cs#L19"
    },
    {
      id: "12", label: ["OneStream","OneStream"],
      title: ["Una regla de cálculo para dos informes", "One calculation for two reporting channels"],
      decision: ["El informe HTML y el servicio de datos de OneStream comparten el mismo núcleo en C#. Para el acumulado, el cálculo suma los importes antes de obtener los porcentajes, en vez de promediar los porcentajes mensuales.",
                 "The HTML report and OneStream data service share a C# calculation engine. It calculates year-to-date percentages from the underlying totals rather than averaging monthly percentages."],
      boundary: ["La prueba local usa datos ficticios y dobles de prueba. No requiere una instancia de OneStream.",
                 "The local test uses sample data and test doubles. It runs without a OneStream instance."],
      code: "src/ReportingCore.cs#L49", test: "tests/routing/Program.cs#L33"
    }
  ];
  let activeCase = cases[0];
  const caseBody = () => {
    const item = projects.find(p => p.number === activeCase.id);
    const base = `${repository}/blob/main/${item.source}/`;
    return `<h3>${tr(...activeCase.title)}</h3>
      <p>${tr(...activeCase.decision)}</p>
      <p class="case-limit">${tr(...activeCase.boundary)}</p>
      <div class="evidence-links">
        <a href="${projectUrl(item)}">${tr('Ver proyecto','View project')}${icon('right')}</a>
        <a href="${base}${activeCase.code}">${tr('Código C#','C# source')}${icon('code')}</a>
        <a href="${base}${activeCase.test}">${tr('Prueba automatizada','Automated test')}${icon('up')}</a>
      </div>`;
  };
  const caseStudies = () => `<section class="shell case-studies" id="cases" aria-labelledby="case-title">
    <div>
      <p class="eyebrow">${tr("Proyectos propios", "Personal projects")}</p>
      <h2 id="case-title">${tr("Decisiones de diseño","Design decisions")}</h2>
      <div class="case-options" role="group" aria-labelledby="case-title">
        ${cases.map(c=>`<button type="button" aria-controls="case-body" data-case="${c.id}" aria-pressed="${c === activeCase}">${tr(...c.label)}</button>`).join("")}
      </div>
    </div>
    <article id="case-body" aria-live="polite">${caseBody()}</article>
  </section>`;
  app.addEventListener("click", event => {
    const choice = event.target.closest("[data-case]");
    if (!choice) return;
    activeCase = cases.find(c => c.id === choice.dataset.case);
    app.querySelectorAll("[data-case]").forEach(b=>b.setAttribute("aria-pressed", String(b===choice)));
    app.querySelector("#case-body").innerHTML = caseBody();
  });
  const experience = () => {
    const areas = [
      {
        title: tr("Backend y datos", "Backend & data"),
        body: tr(
          "Desarrollo APIs REST e integraciones en C# con .NET, .NET Core, ASP.NET Core y MVC. Trabajo con SQL Server, T-SQL y SQL Server Management Studio (SSMS). La API de pagos del portfolio usa EF Core y PostgreSQL.",
          "I build REST APIs and integrations in C# with .NET, .NET Core, ASP.NET Core and MVC. I work with SQL Server, T-SQL and SQL Server Management Studio (SSMS). My payments demo uses EF Core and PostgreSQL."
        ),
        projects: ["01","04"]
      },
      {
        title: tr("IA y Power Platform", "AI & Power Platform"),
        body: tr(
          "Automatizo procesos con Power Automate y Copilot Studio. También trabajo con Power Apps y Dataverse. En mis proyectos combino Python y .NET para consultar documentos con modelos de lenguaje (LLM) y pedir aprobación antes de ejecutar acciones.",
          "I automate workflows with Power Automate and Copilot Studio and also work with Power Apps and Dataverse. In my projects I combine Python and .NET to retrieve documents for language models (LLMs) and request approval before taking action."
        ),
        projects: ["08","11"]
      },
      {
        title: tr("OneStream e informes financieros", "OneStream & financial reporting"),
        body: tr(
          "Desarrollo Workspace Assemblies en C# para generar informes y Cube Views dinámicas en OneStream. Uso SQL, Alteryx y Power BI para preparar y analizar datos.",
          "I develop C# Workspace Assemblies for financial reports and dynamic Cube Views in OneStream. I use SQL, Alteryx and Power BI for data preparation and analysis."
        ),
        projects: ["12"]
      },
      {
        title: tr("Aplicaciones web y de escritorio", "Web & desktop applications"),
        body: tr(
          "Conecto servicios backend con aplicaciones en .NET MAUI, Blazor y WPF. También trabajo con componentes Telerik, React, Angular, HTML, CSS y JavaScript.",
          "I connect backend services to .NET MAUI, Blazor and WPF applications. I also work with Telerik components, React, Angular, HTML, CSS and JavaScript."
        ),
        projects: ["06","10"]
      },
      {
        title: tr("Despliegue y herramientas", "Delivery & tools"),
        body: tr(
          "Trabajo con Azure, IIS, Azure DevOps, Git y GitHub. En el portfolio uso GitHub Actions para compilar y ejecutar pruebas. Mis herramientas de desarrollo incluyen Visual Studio, GitHub Copilot y Codex.",
          "I work with Azure, IIS, Azure DevOps, Git and GitHub. I use GitHub Actions to build and test these projects. My development tools include Visual Studio, GitHub Copilot and Codex."
        ),
        projects: [],
        workflow: true
      }
    ];
    return `<section class="shell section experience" id="experience" aria-labelledby="experience-title">
      <div class="career">
        <p class="eyebrow">${tr("Trayectoria","Background")}</p>
        <h2 id="experience-title">${tr("Experiencia profesional","Professional experience")}</h2>
        <article>
          <h3>PwC España</h3>
          <p class="role-meta">${tr("Especialista · Desde octubre de 2025","Specialist · October 2025 to present")}</p>
          <p>${tr("En logística, diseño la coordinación entre agentes de Copilot Studio y flujos de Power Automate. En proyectos de implantación de OneStream, desarrollo y mantengo Workspace Assemblies en C# para informes financieros.", "In logistics, I design how Copilot Studio agents work with Power Automate flows. On OneStream implementations, I develop and maintain C# Workspace Assemblies for financial reporting.")}</p>
        </article>
        <article>
          <h3>Northern Ireland Housing Executive</h3>
          <p class="role-meta">${tr("Belfast · Julio de 2022 a agosto de 2025","Belfast · July 2022 to August 2025")}</p>
          <p>${tr("Desarrollé servicios para la ciudadanía y aplicaciones internas en .NET. Mi trabajo abarcó la integración de sistemas, la gestión de datos con SQL Server, los procesos en segundo plano y las pruebas de despliegue.", "I developed .NET services for residents and internal applications for staff. My work covered systems integration, SQL Server, background processing, testing and deployment.")}</p>
        </article>
        <a class="text-link" href="${linkedIn}">${tr("Ver trayectoria en LinkedIn","View work history on LinkedIn")}${icon("up")}</a>
      </div>
      <div class="areas">
        <p class="eyebrow">${tr("Tecnologías y ejemplos propios","Skills & personal projects")}</p>
        ${areas.map((area,index)=>`<details${index === 0 ? ' open' : ''}>
          <summary>${area.title}</summary>
          <p>${area.body}</p>
          <div class="evidence-links">${area.projects.map(id => {
            const item = projects.find(p=>p.number === id);
            return `<a href="${projectUrl(item)}">${escape(item.name)}${icon('right')}</a>`;
          }).join('')}${area.workflow ? `<a href="${repository}/blob/main/.github/workflows/ci.yml">${tr("Ver pruebas en GitHub Actions","View GitHub Actions workflow")}${icon('up')}</a>` : ''}</div>
        </details>`).join('')}
      </div>
    </section>`;
  };
  const categories = [
    {name:["Todos","All"], ids:projects.map(p=>p.number)},
    {name:["Finanzas","Finance"], ids:["12","04","06"]},
    {name:["IA y automatización","AI & automation"], ids:["02","05","08","09","10","11"]},
    {name:["APIs y datos","APIs & data"], ids:["01","04","05","07","08"]},
    {name:["Aplicaciones","Apps"], ids:["03","06","07","09","10"]}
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
    document.title = tr("Alex Arceo | Desarrollador backend sénior C# y .NET", "Alex Arceo | Senior .NET Backend Developer");
    if (!projectSlug) {
      app.innerHTML = `${header()}
        <section class="hero">
          ${engraving()}
          <div class="shell hero-inner">
            <div class="hero-copy">
              <p class="eyebrow">${tr("Desarrollador backend sénior","Senior Backend Developer")}</p>
              <h1>Alex Arceo<span>.</span></h1>
              <p class="expertise">${tr("Arquitectura .NET e integración de sistemas", ".NET architecture and systems integration")}</p>
              <p class="intro">${tr("En PwC España diseño cómo se coordinan los agentes de IA en operaciones logísticas. En las implantaciones de OneStream, traduzco las reglas de cálculo financiero a componentes reutilizables en C#.", "At PwC Spain, I design how AI agents work together in logistics operations. For OneStream implementations, I translate financial reporting rules into reusable C# components.")}</p>
              <div class="actions">
                <a class="button primary" href="#cases">${tr("Ver casos técnicos","View case studies")}${icon('down')}</a>
                <a class="button" href="#projects">${t().allProjects}${icon('grid')}</a>
              </div>
            </div>
            <div class="portrait"><span class="crop"><img src="${root}/assets/profile-stack.jpg?v=7df69a9" width="1254" height="1254" alt="Alex Arceo" /></span></div>
          </div>
        </section>
        ${caseStudies()}
        ${experience()}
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
      syncSection();
      bindLanguageSelector();
      return;
    }

    const project = projects.find(item => item.slug === projectSlug);
    if (!project) { window.location.replace(`${root}/`); return; }
    document.title = `${project.name} | Alex Arceo`;
    const architecture = language === "es" ? project.architectureEs : project.architecture;
    const evidence = language === "es" ? project.evidenceEs : project.evidence;
    const details = language === "es" ? project.detailsEs : project.details;
    const steps = details.steps;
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
  const syncSection = () => {
    if (projectSlug) return;
    const hash = ["#projects", "#experience"].includes(window.location.hash) ? window.location.hash : "";
    app.querySelectorAll(".nav a").forEach(link => {
      if (link.hash === hash && link.pathname === new URL(portfolioUrl(), window.location.href).pathname) {
        link.setAttribute("aria-current", hash ? "location" : "page");
      } else link.removeAttribute("aria-current");
    });
  };
  window.addEventListener("hashchange", syncSection);
  const bindLanguageSelector = () => document.querySelectorAll("[data-language]").forEach(button => button.addEventListener("click", () => setLanguage(button.dataset.language)));
  render();
})();
