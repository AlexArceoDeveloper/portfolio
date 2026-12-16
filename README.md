[![Alex Arceo · .NET Backend Developer · Systems integration and applied AI](assets/portfolio-cover.svg)](https://alexarceodeveloper.github.io/portfolio/)

[Portfolio in English](https://alexarceodeveloper.github.io/portfolio/?lang=en) · [Portfolio en español](https://alexarceodeveloper.github.io/portfolio/?lang=es) · [LinkedIn](https://www.linkedin.com/in/alejandro-alfonso-a-028949a7/)

I’m Alex, a **.NET backend developer** specialising in C# APIs, systems integration on Azure and applied AI. Here you can follow a payment retry through the API, inspect an agent’s tool permissions or trace a sensor reading from MQTT to a Blazor dashboard.

**En español:** Desarrollo APIs con C# y ASP.NET Core, integro sistemas en Azure y aplico IA a procesos de negocio. Estos doce proyectos incluyen pagos, telemetría industrial, búsqueda documental y aplicaciones .NET MAUI.

[Design decisions](https://alexarceodeveloper.github.io/portfolio/?lang=en#cases) · [Casos técnicos](https://alexarceodeveloper.github.io/portfolio/?lang=es#cases) · [Technical skills](https://alexarceodeveloper.github.io/portfolio/?lang=en#skills) · [Conocimientos técnicos](https://alexarceodeveloper.github.io/portfolio/?lang=es#skills)

## Projects

| Project | What to look for | Code and checks |
| --- | --- | --- |
| [04 · Intelligent Commerce Platform](https://alexarceodeveloper.github.io/portfolio/projects/intelligent-commerce-platform/) | The payments API returns the original payment ID on a retry with the same key. Risk decisions include the reasons. | [Source](04-intelligent-commerce-platform/) · [Tests](04-intelligent-commerce-platform/tests/Commerce.Domain.Tests/Program.cs) · [Azure App Service template](04-intelligent-commerce-platform/infra/main.bicep) |
| [08 · AI Automation Backend](https://alexarceodeveloper.github.io/portfolio/projects/ai-automation-backend/) | A .NET agent classifies requests, retrieves evidence and flags external notifications for approval. | [Source](08-ai-automation-backend/) · [Policy tests](08-ai-automation-backend/tests/AiAutomation.Tests/Program.cs) · [Python router](08-ai-automation-backend/services/neural-router/) |
| [07 · Industrial Telemetry Platform](https://alexarceodeveloper.github.io/portfolio/projects/industrial-telemetry-platform/) | Simulated equipment sends readings over MQTT. A Blazor dashboard shows when temperature, pressure or vibration crosses a threshold. | [Source](07-industrial-telemetry-platform/) · [Threshold tests](07-industrial-telemetry-platform/tests/Telemetry.Tests/Program.cs) |
| [05 · Agentic Knowledge Hub](https://alexarceodeveloper.github.io/portfolio/projects/agentic-knowledge-hub/) | A retrieval-augmented generation (RAG) workflow cites supporting passages and flags missing evidence. Compare pgvector and Qdrant queries. | [Source](05-agentic-knowledge-hub/) · [Search adapters](05-agentic-knowledge-hub/src/KnowledgeHub.Api/VectorAdapters.cs) · [Tests](05-agentic-knowledge-hub/tests/KnowledgeHub.Tests/Program.cs) |
| [10 · Field Assistant](https://alexarceodeveloper.github.io/portfolio/projects/field-assistant-blazor-hybrid/) | A .NET MAUI Blazor Hybrid client queues tasks without access tokens when the connection drops. | [Source](10-field-assistant-blazor-hybrid/) · [Outbox tests](10-field-assistant-blazor-hybrid/tests/FieldAssistant.Core.Tests/Program.cs) |
| [06 · Commerce Companion](https://alexarceodeveloper.github.io/portfolio/projects/commerce-companion/) | A native .NET MAUI client checks payment details before submission and displays the API’s risk score. | [Source](06-commerce-companion/) · [Payment form](06-commerce-companion/src/Commerce.Companion/MainPage.xaml.cs) |
| [09 · AI Workflow Control Center](https://alexarceodeveloper.github.io/portfolio/projects/ai-workflow-control-center/) | An ASP.NET Core MVC planner explains why a read-only request and an update to a payment provider need different approvals. | [Source](09-ai-workflow-control-center/) · [Planning tests](09-ai-workflow-control-center/tests/AiControlCenter.Tests/Program.cs) |
| [11 · Power Platform Service Requests](https://alexarceodeveloper.github.io/portfolio/projects/power-platform-service-requests/) | A service desk design connects a Power Apps form, SharePoint lists and Power Automate assignment rules, with optional Copilot Studio triage. | [Design](11-power-platform-service-requests/) · [Flow](11-power-platform-service-requests/power-automate/flows/request-intake.definition.json) · [Offline checks](11-power-platform-service-requests/tests/test_artifacts.py) |
| [01 · ASP.NET Core API](https://alexarceodeveloper.github.io/portfolio/projects/aspnet-core-api/) | Minimal API endpoints validate new delivery records and return HTTP errors for missing records. | [Source](01-aspnet-core-api/) · [Health check test](01-aspnet-core-api/tests/Portfolio.Api.Tests/HealthEndpointTests.cs) |
| [02 · AI Workflow Integration](https://alexarceodeveloper.github.io/portfolio/projects/ai-workflow-integration/) | A workflow API removes duplicate tool requests and checks each name against an allowlist without executing the tools. | [Source](02-ai-workflow-integration/) · [Tool registry](02-ai-workflow-integration/src/AiWorkflow.Api/Program.cs) |
| [03 · Blazor Delivery Dashboard](https://alexarceodeveloper.github.io/portfolio/projects/blazor-delivery-dashboard/) | Blazor components turn sample delivery records into status cards and progress indicators. | [Source](03-blazor-delivery-dashboard/) |
| [12 · OneStream Workspace Assemblies](12-onestream-workspace-assemblies/) | A C# reporting model calculates monthly and cumulative budget variances from sample data. | [Interactive demo](https://alexarceodeveloper.github.io/portfolio/projects/onestream-workspace-assemblies/) · [Q1 report](https://alexarceodeveloper.github.io/portfolio/projects/onestream-workspace-assemblies/flash-2026M3.html) · [Guía en español](12-onestream-workspace-assemblies/docs/es.md) |

## Run the checks

With the .NET 10 SDK, run these from the repository root to check payment retries, agent permissions and telemetry alerts:

```sh
dotnet run --project 04-intelligent-commerce-platform/tests/Commerce.Domain.Tests -c Release
dotnet run --project 08-ai-automation-backend/tests/AiAutomation.Tests -c Release
dotnet run --project 07-industrial-telemetry-platform/tests/Telemetry.Tests -c Release
```

The [GitHub Actions workflow](.github/workflows/ci.yml) covers projects 01–11, including .NET and Python tests, Windows builds for both MAUI clients, Docker Compose configuration and Kubernetes manifests.

<details>
<summary>Additional checks for project 12 and the portfolio site</summary>

The [standalone library](https://github.com/AlexArceoDeveloper/OneStream-Workspace-Assemblies) is already included. The tests exercise calculations and routing with local test doubles. The native adapters still need validation in the target environment.

```sh
dotnet run --project 12-onestream-workspace-assemblies/tests/core -c Release
dotnet run --project 12-onestream-workspace-assemblies/tests/routing -c Release
dotnet run --project 12-onestream-workspace-assemblies/demo -c Release -- 2026M3
node tools/OneStreamPreview/verify.mjs
```

The demo writes `flash-2026M3.html` to the current directory. The last command requires Node.js 22 and checks the project routes, shared assets and report figures against the C# model.

</details>

These are personal projects. They use sample data and contain no employer-confidential information, credentials or production data.
