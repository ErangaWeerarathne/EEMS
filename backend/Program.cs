using Microsoft.EntityFrameworkCore;
using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.IdentityModel.Tokens;
using System.Text;
using System.Security.Claims;
using EEMS.Data;
using EEMS.Services;

var builder = WebApplication.CreateBuilder(args);

// Add services to the container
builder.Services.AddControllers();
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen(c =>
{
    c.SwaggerDoc("v1", new() { Title = "EEMS API", Version = "v1" });
});

// Database Configuration - SQL Server
builder.Services.AddDbContext<ApplicationDbContext>(options =>
    options.UseSqlServer(builder.Configuration.GetConnectionString("DefaultConnection")));

// Authentication Configuration
builder.Services.AddAuthentication(JwtBearerDefaults.AuthenticationScheme)
    .AddJwtBearer(options =>
    {
        options.TokenValidationParameters = new TokenValidationParameters
        {
            ValidateIssuer = true,
            ValidateAudience = true,
            ValidateLifetime = true,
            ValidateIssuerSigningKey = true,
            ValidIssuer = builder.Configuration["Jwt:Issuer"],
            ValidAudience = builder.Configuration["Jwt:Audience"],
            IssuerSigningKey = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(builder.Configuration["Jwt:Key"]!))
        };
    });

// CORS Configuration - UPDATED
builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowReactApp", policy =>
    {
        policy.WithOrigins("http://localhost:3000", "https://localhost:3000")
              .AllowAnyHeader()
              .AllowAnyMethod()
              .AllowCredentials();
    });
});

// Register Services
builder.Services.AddScoped<AuthService>();

var app = builder.Build();

// 🔥 FORCE DEVELOPMENT MODE & SWAGGER 🔥
app.UseDeveloperExceptionPage();

// Configure Swagger
app.UseSwagger();
app.UseSwaggerUI(c => 
{
    c.SwaggerEndpoint("/swagger/v1/swagger.json", "EEMS API v1");
    c.RoutePrefix = "swagger";
});

// 🔥 CORS MUST COME BEFORE AUTHENTICATION 🔥
app.UseCors("AllowReactApp");

app.UseAuthentication();
app.UseAuthorization();

// Map controllers
app.MapControllers();

// Add a default route for testing
app.MapGet("/", () => "EEMS Backend is running! Go to /swagger for API documentation.");

Console.WriteLine("🚀 EEMS Backend started successfully!");
Console.WriteLine("📚 Swagger available at: http://localhost:5000/swagger");
Console.WriteLine("🌐 API available at: http://localhost:5000/api");

app.Run();