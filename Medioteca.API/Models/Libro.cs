namespace Medioteca.API.Models
{
    public class Libro : Obra
    {
        public string ISBN { get; set; }
        public string Autor { get; set; }
        public int NumeroPaginas { get; set; }

        // Implementación de la propiedad abstracta
        public override string Tipo => "Libro";
    }
}