using Microsoft.AspNetCore.Builder;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Hosting;
using OrderManagement.Application.Interfaces;
using OrderManagement.Application.Services;
using OrderManagement.Infrastructure.Data;
using OrderManagement.Infrastructure.Repositories;

var builder = WebApplication.CreateBuilder(args);

// Add services to the container.
builder.Services.AddControllers();
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();

var dbPath = Path.Combine(AppContext.BaseDirectory, "orderManagement.db");
builder.Services.AddDbContext<OrderManagementContext>(options =>
    options.UseSqlite($"Data Source={dbPath}"));

builder.Services.AddScoped<IClientRepository, ClientRepository>();
builder.Services.AddScoped<IItemRepository, ItemRepository>();
builder.Services.AddScoped<IOrderRepository, OrderRepository>();
builder.Services.AddScoped<IOrderService, OrderService>();

builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowReact", policy =>
    {
          policy.WithOrigins("http://localhost:3000", "http://localhost:3001")
              .AllowAnyHeader()
              .AllowAnyMethod()
              .AllowCredentials();
    });
});

var app = builder.Build();

// Ensure DB is created and seeded
using (var scope = app.Services.CreateScope())
{
    var db = scope.ServiceProvider.GetRequiredService<OrderManagementContext>();
    db.Database.EnsureCreated();

    // Seed clients if empty
    if (!db.Clients.Any())
    {
        db.Clients.AddRange(
            new OrderManagement.Domain.Entities.Client { ClientName = "John Traders Pvt Ltd", Address1 = "No. 22, Main Street", Address2 = "Colombo 03", Address3 = "Western Province", Suburb = "Colombo", State = "WP", PostCode = "00300" },
            new OrderManagement.Domain.Entities.Client { ClientName = "ABC Trading Company", Address1 = "No. 45, High Street", Address2 = "Kandy Road", Address3 = "Central Province", Suburb = "Kandy", State = "CP", PostCode = "20000" },
            new OrderManagement.Domain.Entities.Client { ClientName = "XYZ Enterprises", Address1 = "No. 15, Galle Street", Address2 = "Fort", Address3 = "Western Province", Suburb = "Colombo", State = "WP", PostCode = "00100" }
        );
        db.SaveChanges();
    }

    // Seed items if empty
    if (!db.Items.Any())
    {
        db.Items.AddRange(
            new OrderManagement.Domain.Entities.Item { ItemCode = "ITM001", Description = "Blue Pen", Price = 50.00m },
            new OrderManagement.Domain.Entities.Item { ItemCode = "ITM002", Description = "A4 Paper", Price = 1200.00m },
            new OrderManagement.Domain.Entities.Item { ItemCode = "ITM003", Description = "Office Chair", Price = 5000.00m },
            new OrderManagement.Domain.Entities.Item { ItemCode = "ITM004", Description = "Desk Lamp", Price = 2500.00m },
            new OrderManagement.Domain.Entities.Item { ItemCode = "ITM005", Description = "Notebook", Price = 300.00m }
        );
        db.SaveChanges();
    }
}

if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();
}

app.UseCors("AllowReact");
app.UseAuthorization();
app.MapControllers();

app.Run();
