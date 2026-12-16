[![Alex Arceo · .NET Backend Developer · Systems integration and applied AI](../assets/section-heading.svg)](https://alexarceodeveloper.github.io/portfolio/projects/ai-workflow-integration/)

[Profile](https://github.com/AlexArceoDeveloper)　·　[Portfolio](https://alexarceodeveloper.github.io/portfolio/#projects)　·　[Project 02](https://alexarceodeveloper.github.io/portfolio/projects/ai-workflow-integration/)　·　[Architecture](docs/architecture.md)

# AI Workflow Integration

This ASP.NET Core API checks which tools a workflow may use. It returns a plan without executing actions or contacting a model.

## What to check

- `POST /api/workflows/run` requires a nonempty objective.
- The orchestrator removes duplicate tool names without regard to case.
- The response includes a run ID and the reason each step was approved or blocked.

For example, requesting `jobs.score`, `JOBS.SCORE` and `mail.send` returns one approved scoring step and one blocked email step.

## Run locally

```powershell
dotnet run --project src/AiWorkflow.Api/AiWorkflow.Api.csproj
```

The first version uses a deterministic allowlisted workflow instead of external credentials, making the security boundary easy to review and test.
