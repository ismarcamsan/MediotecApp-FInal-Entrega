using Medioteca.API.Models;
using System.Collections.Generic;
using System.Threading.Tasks;

namespace Medioteca.API.Interfaces
{
    // Define los métodos que cualquier Repositorio de Obras debe implementar.
    public interface IObraRepository
    {
        //Buscar por contenido/título
        Task<IEnumerable<Obra>> BuscarObrasAsync(string? terminoBusqueda, string? tipo); 
        
        //Mostrar información pormenorizada (por ID)
        Task<Obra?> GetObraByIdAsync(int id);
        
        //Agregar una nueva obra
        Task AddPropuestaAsync(Propuesta propuesta);

        Task<IEnumerable<Obra>> GetAllObrasAsync(); 
    }
}