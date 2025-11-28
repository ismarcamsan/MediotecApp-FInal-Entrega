using Medioteca.API.Models;

namespace Medioteca.API.Interfaces
{
    public interface IUsuarioRepository
    {
        Usuario? GetUsuarioById(int id);
        IEnumerable<Usuario> GetTodosUsuarios();
        void DeshabilitarUsuario(int id);
        void HabilitarUsuario(int id);
        
    }
}