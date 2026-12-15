![Alex Arceo portfolio banner](assets/portfolio-banner.png)

<p align="center">
  <img src="assets/a-sharp-logo.png" alt="A# logo" width="88" />
</p>

# Alex Arceo | C#, .NET & AI

I build APIs and AI agents with .NET. I also work on OneStream implementations and develop Workspace Assemblies in C#.

Creo APIs y agentes de IA con .NET. También trabajo en implementaciones de OneStream y desarrollo Workspace Assemblies en C#.

## Portfolio website

Explore 12 projects in [English](https://alexarceodeveloper.github.io/portfolio/?lang=en) or [Spanish](https://alexarceodeveloper.github.io/portfolio/?lang=es). Each page explains the architecture and how to verify the project.

**12 · [OneStream Workspace Assemblies](https://alexarceodeveloper.github.io/portfolio/projects/onestream-workspace-assemblies/?lang=en)** · [Ficha en español](https://alexarceodeveloper.github.io/portfolio/projects/onestream-workspace-assemblies/?lang=es)

The standalone .NET 10 demo compares actual results with budget using simulated data. The native adapters must be compiled in the target OneStream environment.

La demo independiente de .NET 10 compara los resultados reales con el presupuesto a partir de datos simulados. Los adaptadores nativos se compilan en el entorno de destino de OneStream.

## Selected engineering evidence

| Project | What it demonstrates | Verification |
| --- | --- | --- |
| [OneStream Workspace Assemblies](https://github.com/AlexArceoDeveloper/OneStream-Workspace-Assemblies) | C# service factory in the Default workspace, XFBR, dynamic Cube Views, typed financial reporting and correlated logging | Standalone .NET 10 demo and tests in the linked repository |
| [Field Assistant · Blazor Hybrid](10-field-assistant-blazor-hybrid) | .NET MAUI Blazor Hybrid, typed agent API integration, HTTPS boundaries, transient authentication and an offline-safe outbox | Windows release build plus executable core tests |
| [AI Workflow Control Center](09-ai-workflow-control-center) | ASP.NET Core MVC, strongly typed Razor views, explainable routing and approval-aware workflow planning | Release build plus executable planning tests |
| [Power Platform Service Requests](11-power-platform-service-requests) | Power Apps Canvas and Power Fx design, SharePoint list modelling, Power Automate flow design, Copilot Studio triage and source-control-friendly ALM boundaries | Offline schema and secret-safety validation |
| [AI Automation Backend](08-ai-automation-backend) | .NET 10 AI agents, RAG, EF Core/PostgreSQL, Identity/JWT, AWS S3, OpenTelemetry and a Python neural-routing service | Executable .NET and Python tests plus compose topology |
| [Intelligent Commerce Platform](04-intelligent-commerce-platform) | .NET 10 payments API, PostgreSQL/EF Core persistence, idempotency, signed webhooks, explainable risk rules, Docker and Azure Bicep | Executable domain tests and compose environment |
| [Agentic Knowledge Hub](05-agentic-knowledge-hub) | Grounded retrieval, pgvector/Qdrant, approval-aware agents, external model integration and Python/.NET evaluation | Executable Python, safety, workflow and retrieval tests |
| [Blazor Delivery Dashboard](03-blazor-delivery-dashboard) | Blazor UI, API integration and delivery-oriented presentation | Release build in CI |
| [AI Workflow Integration](02-ai-workflow-integration) | Provider-neutral orchestration, explicit tools and safe outputs | Release build in CI |
| [ASP.NET Core API](01-aspnet-core-api) | Minimal APIs, validation and integration testing | xUnit API test in CI |
| [Commerce Companion](06-commerce-companion) | Native .NET MAUI client for the commerce API with validation and safe HTTP boundaries | Windows release build in CI |
| [Industrial Telemetry Platform](07-industrial-telemetry-platform) | MQTT ingestion, simulated equipment, append-only events and an interactive Blazor operations dashboard | Executable rules and persistence tests |

## Technical focus

- **C# & .NET:** .NET 10, ASP.NET Core MVC, REST APIs, EF Core, JWT, Blazor, Blazor Hybrid, .NET MAUI
- **AI:** agents, RAG, model integrations, Python, FastAPI
- **Business applications:** OneStream Workspace Assemblies, Power Platform
- **Cloud & data:** Azure, SQL Server, T-SQL, PostgreSQL, AWS S3
- **Web:** Angular, HTML, CSS, JavaScript, Razor
- **Infrastructure & telemetry:** Docker, Kubernetes, MQTT, OpenTelemetry, CI/CD

## Quality gates

Every public increment is expected to pass:

- Release builds for all backend and web projects plus both MAUI Windows clients.
- API integration tests plus executable domain, workflow, policy and client-core tests.
- A repository audit that rejects private operating material, secrets and unintended metadata.
- GitHub Actions validation on pushes and pull requests.

## Explore locally

For projects 01–11, follow each project's instructions or run the build and test commands from [the CI workflow](.github/workflows/ci.yml). Project 12 has its own [source, setup instructions and tests](https://github.com/AlexArceoDeveloper/OneStream-Workspace-Assemblies).

## Scope

These are personal demonstration projects, separate from professional employment experience. They contain no employer-confidential information, credentials or production data.
