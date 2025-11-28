using Medioteca.API.Data;
using Medioteca.API.Interfaces;
using Medioteca.API.Models;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;

namespace Medioteca.API.Services
{
    // Implementa el contrato IObraRepository usando los datos simulados.
    public class ObraRepository : IObraRepository
    {
        private readonly List<Obra> _obras;
        // private readonly List<Propuesta> _propuestas; 
        public ObraRepository()
        {
            // Inicializa los datos en memoria al crear la clase.
            _obras = DbSeeder.GetObras().ToList();
            // _propuestas = new List<Propuesta>();
        }

        // Obtiene todas las obras.
        public Task<IEnumerable<Obra>> GetAllObrasAsync()
        {
            return Task.FromResult<IEnumerable<Obra>>(_obras);
        }

        // Obtiene una obra por ID.
        public Task<Obra?> GetObraByIdAsync(int id)
        {
            // FirstOrDefault busca el primer elemento que cumpla la condición o devuelve null.
            return Task.FromResult(_obras.FirstOrDefault(o => o.Id == id));
        }

        // Lógica de Búsqueda (Buscar por título y tipo)
        public Task<IEnumerable<Obra>> BuscarObrasAsync(string? terminoBusqueda, string? tipo)
        {
            var query = _obras.AsQueryable();

            if (!string.IsNullOrWhiteSpace(terminoBusqueda))
            {
                // Convierte a minúsculas para hacer una búsqueda sin distinción de mayúsculas.
                string lowerTerm = terminoBusqueda.ToLower(); 
                query = query.Where(o => o.Titulo != null && o.Titulo.ToLower().Contains(lowerTerm));
            }

            if (!string.IsNullOrWhiteSpace(tipo))
            {
                // Filtra por el tipo de obra (Libro, Musica, Pelicula)
                string lowerTipo = tipo.ToLower();
                query = query.Where(o => o.Tipo != null && o.Tipo.ToLower() == lowerTipo);
            }

            return Task.FromResult<IEnumerable<Obra>>(query.ToList());
        }

        // Agrega una nueva propuesta 
        public Task AddPropuestaAsync(Propuesta propuesta)
        {
            // Por ahora, solo simulamos que se guarda.
            // En un sistema real, se guardaría en la tabla Propuestas.
            // Para mantener la estructura POO de los modelos, necesitamos crear el modelo Propuesta.
            return Task.CompletedTask;
        }
    }
}