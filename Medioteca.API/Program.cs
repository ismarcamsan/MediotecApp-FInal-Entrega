using Medioteca.API.Interfaces;
using Medioteca.API.Services;

var builder = WebApplication.CreateBuilder(args);

// --- 1. CONFIGURACIÓN DE CORS ---
// Permite que Angular (http://localhost:4200) se comunique con la API.
builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowAngularApp",
        policy =>
        {
            policy.WithOrigins("http://localhost:4200") // El puerto estándar de Angular
                  .AllowAnyHeader()
                  .AllowAnyMethod();
        });
});


// --- 2. INYECCIÓN DE DEPENDENCIA ---
builder.Services.AddScoped<IObraRepository, ObraRepository>();
builder.Services.AddSingleton<IUsuarioRepository, UsuarioRepository>();

builder.Services.AddControllers();
// Configuración de Swagger (documentación automática de la API)
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();

var app = builder.Build();

// Configuración del Pipeline de peticiones.
if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();
}

// Habilita el uso de la política CORS definida.
app.UseCors("AllowAngularApp");

app.UseAuthorization();

app.MapControllers();

app.Run();