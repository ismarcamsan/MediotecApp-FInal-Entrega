namespace Medioteca.API.Models
{
    // Clase Base para los tipos de contenido: Libros, Música, Películas.
  
    public abstract class Obra
    {
        public int Id { get; set; }
        public string Titulo { get; set; }
        public string Resumen { get; set; }
        public DateTime FechaPublicacion { get; set; }
        
        // Campo común para los tres tipos.
       // public string UrlImagen { get; set; }

        // Propiedad clave para identificar el tipo de medio en las búsquedas.
        public abstract string Tipo { get; }
    }
}