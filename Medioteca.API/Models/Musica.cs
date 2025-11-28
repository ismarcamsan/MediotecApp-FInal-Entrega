namespace Medioteca.API.Models
{
    public class Musica : Obra
    {
        public string Artista { get; set; }
        public string Genero { get; set; }
        public int DuracionSegundos { get; set; }

        // Implementación de la propiedad abstracta
        public override string Tipo => "Musica";
    }
}