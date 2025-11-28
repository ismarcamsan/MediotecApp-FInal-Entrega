using System;

namespace Medioteca.API.Models
{
    // Modelo para manejar las propuestas de obras de los usuarios
    public class Propuesta
    {
        public int Id { get; set; }
        public string? Titulo { get; set; }
        public string? Tipo { get; set; } // Tipo: Libro, Musica, Pelicula
        public string? DetallePropuesto { get; set; }
        public int UsuarioId { get; set; } // Clave foránea al usuario que la propone
        public DateTime FechaPropuesta { get; set; }
    }
}