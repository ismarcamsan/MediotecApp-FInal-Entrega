using Medioteca.API.Interfaces;
using Medioteca.API.Models;
using Microsoft.AspNetCore.Mvc;

namespace Medioteca.API.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class AdministracionController : ControllerBase
    {
        private readonly IUsuarioRepository _usuarioRepository;

        public AdministracionController(IUsuarioRepository usuarioRepository)
        {
            _usuarioRepository = usuarioRepository;
        }

        [HttpGet("usuarios")]
        public ActionResult<IEnumerable<Usuario>> GetUsuarios()
        {
            return Ok(_usuarioRepository.GetTodosUsuarios());
        }

        [HttpPost("deshabilitar/{id}")]
        public IActionResult DeshabilitarUsuario(int id)
        {
            var usuario = _usuarioRepository.GetUsuarioById(id);
            if (usuario == null)
            {
                return NotFound(new { mensaje = "Usuario no encontrado." });
            }
            if (usuario.Rol == "Administrador")
            {
                return BadRequest(new { mensaje = "No se puede deshabilitar al administrador." });
            }

            _usuarioRepository.DeshabilitarUsuario(id);
            
            return Ok(new { mensaje = $"Usuario {usuario.Nombre} (ID: {id}) deshabilitado con éxito." });
        }
        [HttpPost("habilitar/{id}")]
    public IActionResult Habilitar(int id)
        {
            if (id == 101)
            {
                return BadRequest(new { mensaje = "No puedes modificar el estado de la cuenta de administrador." });
            }

            var usuario = _usuarioRepository.GetUsuarioById(id);
            if (usuario == null)
            {
                return NotFound(new { mensaje = "Usuario no encontrado." });
            }

            if (usuario.Habilitado)
            {
                return Ok(new { mensaje = $"El usuario {id} ya está habilitado." });
            }

            // Llama al método correcto
            _usuarioRepository.HabilitarUsuario(id); 

            return Ok(new { mensaje = $"El usuario {id} ha sido habilitado." });
        }
    }
}