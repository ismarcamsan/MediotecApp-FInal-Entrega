namespace Medioteca.API.Models
{
    public class Pelicula : Obra
    {
        public string Director { get; set; }
        public string Genero { get; set; }
        public int DuracionMinutos { get; set; }

        // Implementación de la propiedad abstracta
        public override string Tipo => "Pelicula";
    }
}