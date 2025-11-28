using Medioteca.API.Interfaces;
using Medioteca.API.Models;

namespace Medioteca.API.Services
{
    public class UsuarioRepository : IUsuarioRepository
    {
        private readonly List<Usuario> _usuarios = new List<Usuario>
        {
            // Usuario Administrador (ID 101)
            new Usuario { Id = 101, Nombre = "Admin Global", Email = "admin@medioteca.com", Rol = "Administrador", Habilitado = true },
            // Usuario Socio (ID 102)
            new Usuario { Id = 102, Nombre = "Socio Prueba", Email = "socio@medioteca.com", Rol = "Socio", Habilitado = true },
            new Usuario { Id = 103, Nombre = "Socio Deshabilitado", Email = "des@medioteca.com", Rol = "Socio", Habilitado = false }
        };

        public Usuario? GetUsuarioById(int id)
        {
            return _usuarios.FirstOrDefault(u => u.Id == id);
        }

        public IEnumerable<Usuario> GetTodosUsuarios()
        {
            return _usuarios;
        }

        public void DeshabilitarUsuario(int id)
        {
            var usuario = _usuarios.FirstOrDefault(u => u.Id == id);
            if (usuario != null && usuario.Rol != "Administrador")
            {
                usuario.Habilitado = false;
            }
        }
        public void HabilitarUsuario(int id)
        {
            var usuario = _usuarios.FirstOrDefault(u => u.Id == id);
            if (usuario != null)
            {
                // Solo habilitamos si el usuario es un Socio (o Admin)
                if (usuario.Rol == "Socio" || usuario.Rol == "Administrador") 
                {
                    usuario.Habilitado = true;
                }
            }
        }
    }
}