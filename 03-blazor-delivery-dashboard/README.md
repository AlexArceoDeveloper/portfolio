[![Alex Arceo · .NET Backend Developer · Systems integration and applied AI](../assets/section-heading.svg)](https://alexarceodeveloper.github.io/portfolio/projects/blazor-delivery-dashboard/)

[Profile](https://github.com/AlexArceoDeveloper)　·　[Portfolio](https://alexarceodeveloper.github.io/portfolio/#projects)　·　[Project 03](https://alexarceodeveloper.github.io/portfolio/projects/blazor-delivery-dashboard/)

# Blazor Delivery Dashboard

A Blazor dashboard for comparing the status and progress of sample projects. It uses local data and runs without a separate API.

## What to check

- [DeliveryService.cs](src/DeliveryDashboard/Services/DeliveryService.cs) supplies the sample records through dependency injection.
- [Home.razor](src/DeliveryDashboard/Components/Pages/Home.razor) turns each record into a status card with a native HTML progress indicator.
- Change a sample percentage, rebuild and check the matching card. The automated check for this project is a release build.

## Run locally

```powershell
dotnet run --project src/DeliveryDashboard/DeliveryDashboard.csproj
```
