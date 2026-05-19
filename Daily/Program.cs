using Daily.Extensions.DapperExtensions;
using Daily.Repositories;
using Dapper;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddMvc();
builder.Services.AddControllersWithViews();
builder.Services.AddScoped<IHabitRepository, HabitDapperRepository>();
builder.Services.AddScoped<IDayRepository, DayRepository>();
builder.Services.AddScoped<IHabitTimeRepository, HabitTimeDapperRepository>();
var app = builder.Build();


app.UseStaticFiles();
app.MapControllerRoute("Days", "{controller=Home}/{action=Index}/{date:datetime}");
app.MapDefaultControllerRoute();

//app.MapGet("/", () => "Hello World!");

SqlMapper.AddTypeHandler(new SqlDateOnlyTypeHandler());
SqlMapper.AddTypeHandler(new SqlTimeOnlyTypeHandler());
app.Run();
