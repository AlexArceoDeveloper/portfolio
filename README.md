[![Alex Arceo · Senior .NET Backend Developer · Systems integration, AI and OneStream](assets/portfolio-cover.svg)](https://alexarceodeveloper.github.io/portfolio/)

[Portfolio in English](https://alexarceodeveloper.github.io/portfolio/?lang=en) · [Portfolio en español](https://alexarceodeveloper.github.io/portfolio/?lang=es) · [LinkedIn](https://www.linkedin.com/in/alejandro-alfonso-a-028949a7/)

**Senior .NET Backend Developer** focused on systems integration, AI orchestration and financial reporting. The examples below show how I handle payment retries, enforce agent permissions and keep OneStream calculations consistent across reports.

**Desarrollador backend sénior** especializado en integración de sistemas con C# y .NET. Los casos técnicos muestran cómo resuelvo los reintentos de pago, los permisos de los agentes de IA y la coherencia de los cálculos financieros en OneStream.

[Design decisions](https://alexarceodeveloper.github.io/portfolio/?lang=en#cases) · [Casos técnicos](https://alexarceodeveloper.github.io/portfolio/?lang=es#cases) · [Experiencia y tecnologías](https://alexarceodeveloper.github.io/portfolio/?lang=es#experience)

## 12 · OneStream Workspace Assemblies

[![Q1 2026 · Operating result versus budget · €130,600 actual, €117,000 budget, sample data](assets/financial-preview.svg)](https://alexarceodeveloper.github.io/portfolio/projects/onestream-workspace-assemblies/)

[Interactive preview](https://alexarceodeveloper.github.io/portfolio/projects/onestream-workspace-assemblies/) · [Q1 financial report](https://alexarceodeveloper.github.io/portfolio/projects/onestream-workspace-assemblies/flash-2026M3.html) · [Source and tests](12-onestream-workspace-assemblies/) · [Guía en español](12-onestream-workspace-assemblies/docs/es.md)

Why did March beat budget by €6,100? Revenue exceeded plan by €8,500, while operating expenses came in €2,400 above budget. The project shows how the same C# model produces both the monthly result and the €13,600 first-quarter variance using fictional data.

La vista interactiva explica las diferencias entre el resultado y el presupuesto. El proyecto incluye la fábrica de servicios del workspace Default, funciones XFBR, vistas dinámicas y pruebas locales. Los adaptadores nativos requieren validación en OneStream.

## Selected engineering evidence

| Project | What it demonstrates | Verification |
| --- | --- | --- |
| [OneStream Workspace Assemblies](12-onestream-workspace-assemblies/) | C# service factory in the Default workspace, XFBR, dynamic Cube Views, typed financial reporting and correlated logging | Standalone .NET 10 demo and tests in this repository |
| [Field Assistant · Blazor Hybrid](10-field-assistant-blazor-hybrid) | .NET MAUI Blazor Hybrid, typed agent API integration, HTTPS boundaries, transient authentication and an offline-safe outbox | Windows release build plus executable core tests |
| [AI Workflow Control Center](09-ai-workflow-control-center) | ASP.NET Core MVC, strongly typed Razor views, explainable routing and approval-aware workflow planning | Release build plus executable planning tests |
| [Power Platform Service Requests](11-power-platform-service-requests) | Power Apps Canvas and Power Fx design, SharePoint list modelling, Power Automate flow design, Copilot Studio triage and source-control-friendly ALM boundaries | Offline schema and secret-safety validation |
| [AI Automation Backend](08-ai-automation-backend) | .NET 10 AI agents, RAG, EF Core/PostgreSQL, Identity/JWT, AWS S3, OpenTelemetry and a Python neural-routing service | Executable .NET and Python tests plus compose topology |
| [Intelligent Commerce Platform](04-intelligent-commerce-platform) | .NET 10 payments API, PostgreSQL/EF Core persistence, idempotency, signed webhooks, explainable risk rules, Docker and Azure Bicep | Executable domain tests and compose environment |
| [Agentic Knowledge Hub](05-agentic-knowledge-hub) | Grounded retrieval, pgvector/Qdrant, approval-aware agents, external model integration and Python/.NET evaluation | Executable Python, safety, workflow and retrieval tests |
| [Blazor Delivery Dashboard](03-blazor-delivery-dashboard) | Blazor status cards and progress indicators backed by an in-memory service | Release build in CI |
| [AI Workflow Integration](02-ai-workflow-integration) | Deduplication and permission checks for workflow tools without executing them | Release build in CI |
| [ASP.NET Core API](01-aspnet-core-api) | Delivery endpoints, input validation and HTTP responses | xUnit integration test for the health endpoint |
| [Commerce Companion](06-commerce-companion) | Native .NET MAUI client for the commerce API with validation and safe HTTP boundaries | Windows release build in CI |
| [Industrial Telemetry Platform](07-industrial-telemetry-platform) | MQTT ingestion, simulated equipment, append-only events and an interactive Blazor operations dashboard | Executable rules and persistence tests |

## Technical background

I work primarily on **C# backend services**. The project table above identifies what is implemented in each demo. My wider experience includes:

- **Backend and data** — .NET and .NET Core, ASP.NET Core/MVC, REST APIs, EF Core, SQL Server, T-SQL, SQL Server Management Studio (SSMS) and PostgreSQL.
- **Business applications** — C# Workspace Assemblies and dynamic Cube Views in OneStream, Power Apps, Dataverse, Power Automate and Copilot Studio.
- **AI and analytics** — Python, language models (LLMs), retrieval with citations, Alteryx and Power BI.
- **Client applications** — .NET MAUI, Blazor, WPF, Telerik, React, Angular, HTML, CSS and JavaScript.
- **Delivery and tooling** — Azure, IIS, Azure DevOps, GitHub Actions, Git, Docker, Visual Studio, GitHub Copilot and Codex.

## Quality gates

Every public increment is expected to pass:

- Release builds for all backend and web projects plus both MAUI Windows clients.
- API integration tests plus executable domain, workflow, policy and client-core tests.
- A repository audit that rejects private operating material, secrets and unintended metadata.
- GitHub Actions validation on pushes and pull requests.

## Explore locally

For projects 01–11, follow each project's instructions or run the build and test commands from [the CI workflow](.github/workflows/ci.yml). Project 12 includes the [full library](12-onestream-workspace-assemblies/) as a Git subtree of its [standalone repository](https://github.com/AlexArceoDeveloper/OneStream-Workspace-Assemblies). No additional clone is necessary.

```sh
dotnet run --project 12-onestream-workspace-assemblies/tests/core -c Release
dotnet run --project 12-onestream-workspace-assemblies/tests/routing -c Release
dotnet run --project 12-onestream-workspace-assemblies/demo -c Release -- 2026M3
dotnet run --project tools/OneStreamPreview -c Release
```

The demo writes `flash-2026M3.html` to the current directory. The last command prints the January–March series used by the interactive chart in `web/portfolio.js`. The two test projects verify the calculation engine and local routing with test doubles, not a live OneStream instance.

Run `node tools/OneStreamPreview/verify.mjs` with .NET 10 and Node.js 22 to compare the published chart and report with the C# model and verify the project routes.

## Scope

These are personal demonstration projects, separate from professional employment experience. They contain no employer-confidential information, credentials or production data.
