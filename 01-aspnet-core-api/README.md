[![Alex Arceo · .NET Backend Developer · Systems integration and applied AI](../assets/section-heading.svg)](https://alexarceodeveloper.github.io/portfolio/projects/aspnet-core-api/)

[Profile](https://github.com/AlexArceoDeveloper)　·　[Portfolio](https://alexarceodeveloper.github.io/portfolio/#projects)　·　[Project 01](https://alexarceodeveloper.github.io/portfolio/projects/aspnet-core-api/)

# ASP.NET Core API

A small ASP.NET Core API for creating and retrieving deliveries. It keeps records in memory so you can inspect the HTTP contract without a database or credentials.

## What to check

- Send a request to `POST /api/deliveries` with a blank name to see a validation error. With a valid name, follow the `Location` header from the 201 response.
- Retrieve an unknown ID with `GET /api/deliveries/{id}` to check the 404 response.
- The xUnit integration test covers `GET /health`. The delivery examples above are manual checks.

For persistent data and authentication, see [AI Automation Backend](../08-ai-automation-backend/).

## Local verification

```powershell
dotnet build src/Portfolio.Api/Portfolio.Api.csproj
dotnet test tests/Portfolio.Api.Tests/Portfolio.Api.Tests.csproj
```
