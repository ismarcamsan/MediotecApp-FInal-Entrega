using Medioteca.API.Interfaces;
using Medioteca.API.Models;
using Microsoft.AspNetCore.Mvc;
using System.Collections.Generic;
using System.Threading.Tasks;

namespace Medioteca.API.Controllers
{
    [ApiController]
    [Route("api/[controller]")] // Define la ruta: /api/Obras
    public class ObrasController : ControllerBase
    {
        private readonly IObraRepository _obraRepository;

        // Inyección de Dependencia
        public ObrasController(IObraRepository obraRepository)
        {
            _obraRepository = obraRepository;
        }

        // GET: api/Obras?terminoBusqueda=cien&tipo=libro
      
        [HttpGet]
        public async Task<ActionResult<IEnumerable<Obra>>> GetObras(
            [FromQuery] string? terminoBusqueda, 
            [FromQuery] string? tipo)
        {
            var obras = await _obraRepository.BuscarObrasAsync(terminoBusqueda, tipo);
            return Ok(obras);
        }

        // GET: api/Obras/2
        
        [HttpGet("{id}")]
        public async Task<ActionResult<Obra>> GetObra(int id)
        {
            var obra = await _obraRepository.GetObraByIdAsync(id);

            if (obra == null)
            {
                return NotFound(); // Error 404 si no existe
            }

            return Ok(obra);
        }

        // POST: api/Obras/propuesta
        
        [HttpPost("propuesta")]
        public async Task<IActionResult> PostPropuesta([FromBody] Propuesta propuesta)
        {
            // Validación simple
            if (string.IsNullOrWhiteSpace(propuesta.Titulo))
            {
                return BadRequest("El título de la propuesta es obligatorio.");
            }

            await _obraRepository.AddPropuestaAsync(propuesta);
            
            return StatusCode(201, new { mensaje = "Propuesta enviada con éxito. Será revisada." });
        }
    }
}