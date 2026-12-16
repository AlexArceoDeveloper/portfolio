using System.Data;
using System.Text.Json;
using Workspace.__WsNamespacePrefix.__WsAssemblyName;

string[] periods = ["2026M1", "2026M2", "2026M3"];
var preview = periods.Select(period =>
{
    using var monthly = ReportingCore.DemoVariance(period);
    using var ytd = ReportingCore.DemoVarianceYTD(period);
    return new { period, monthly = OperatingResult(monthly), ytd = OperatingResult(ytd) };
});

Console.WriteLine(JsonSerializer.Serialize(preview, JsonSerializerOptions.Web));

static Amounts OperatingResult(DataTable report)
{
    var row = report.AsEnumerable().Single(r => r.Field<string>("Metric") == "OperatingResult");
    return new Amounts(row.Field<decimal>("Actual"), row.Field<decimal>("Budget"));
}

record Amounts(decimal Actual, decimal Budget);
