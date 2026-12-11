
using System.Text;
using EcoSense.Api.Data;
using EcoSense.Api.Services;
using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.EntityFrameworkCore;
using Microsoft.IdentityModel.Tokens;

var builder = WebApplication.CreateBuilder(args);

// Controllers
builder.Services.AddControllers();

// SQL Server
builder.Services.AddDbContext<ApplicationDbContext>(options =>
    options.UseSqlServer(
        builder.Configuration.GetConnectionString("DefaultConnection")
    )
);
builder.Services.AddScoped<PasswordService>();
builder.Services.AddScoped<TokenService>();
// JWT Authentication
var jwtKey = builder.Configuration["Jwt:Key"]
    ?? throw new InvalidOperationException("JWT Key is missing.");

var key = Encoding.UTF8.GetBytes(jwtKey);

builder.Services.AddAuthentication(options =>
{
    options.DefaultAuthenticateScheme = JwtBearerDefaults.AuthenticationScheme;
    options.DefaultChallengeScheme = JwtBearerDefaults.AuthenticationScheme;
})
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
        IssuerSigningKey = new SymmetricSecurityKey(key),
        ClockSkew = TimeSpan.Zero
    };
});

// Authorization
builder.Services.AddAuthorization();

// CORS Angular
builder.Services.AddCors(options =>
{
    options.AddPolicy("AngularPolicy", policy =>
    {
        policy.WithOrigins("http://localhost:4200")
              .AllowAnyHeader()
              .AllowAnyMethod();
    });
});

// Swagger
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();

var app = builder.Build();

using (var scope = app.Services.CreateScope())
{
    var context = scope.ServiceProvider
        .GetRequiredService<ApplicationDbContext>();

    var passwordService = scope.ServiceProvider
        .GetRequiredService<PasswordService>();

    var configuration = scope.ServiceProvider
        .GetRequiredService<IConfiguration>();

    var adminEmail = configuration["Admin:Email"]
        ?? throw new InvalidOperationException("Admin email missing.");

    var adminNom = configuration["Admin:Nom"]
        ?? throw new InvalidOperationException("Admin name missing.");

    var adminPassword = configuration["Admin:Password"]
        ?? throw new InvalidOperationException("Admin password missing.");

    var adminExists = await context.Utilisateurs
        .AnyAsync(u => u.Email == adminEmail);

    if (!adminExists)
    {
        var admin = new EcoSense.Api.Models.Utilisateur
        {
            Nom = adminNom,
            Email = adminEmail,
            MotDePasseHash = passwordService.HashPassword(adminPassword),
            Role = "Admin",
            Actif = true,
            DateCreation = DateTime.UtcNow
        };

        context.Utilisateurs.Add(admin);
        await context.SaveChangesAsync();
    }
}

if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();
}

app.UseHttpsRedirection();

app.UseCors("AngularPolicy");

app.UseAuthentication();
app.UseAuthorization();

app.MapControllers();

app.Run();
