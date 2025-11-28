using System.ComponentModel.DataAnnotations;

namespace Medioteca.API.Models
{
    public class Usuario
    {
        [Key]
        public int Id { get; set; }

        [Required] // <-- CORRECCIÓN: Usamos [Required] en lugar de 'required'
        public string Nombre { get; set; } = string.Empty;

        [Required] // <-- CORRECCIÓN: Usamos [Required] en lugar de 'required'
        public string Email { get; set; } = string.Empty;

        [Required]
        public string Rol { get; set; } = "Socio"; // Administrador o Socio

        public bool Habilitado { get; set; } = true;
    }
}