import { Component } from '@angular/core';
import { ObraService, Propuesta } from '../../services/obra.service';
import { FormsModule } from '@angular/forms'; 
import { CommonModule } from '@angular/common'; 
import { RouterLink } from '@angular/router';
@Component({
  selector: 'app-propuesta',
  standalone: true,
  imports: [FormsModule, CommonModule, RouterLink], 
  templateUrl: './propuesta.component.html',
  styleUrl: './propuesta.component.css'
})
export class PropuestaComponent {
  // Inicializamos el objeto Propuesta con valores predeterminados
  propuesta: Propuesta = {
    titulo: '',
    tipo: 'Libro',
    detallePropuesto: '',
    usuarioId: 102 // Simulamos que el usuario logueado es el Socio Prueba (ID 102)
  };
  
  tiposContenido = ['Libro', 'Música', 'Película'];
  mensajeExito: string | null = null; 
  mensajeError: string | null = null; 
  
  constructor(private obraService: ObraService) { }

  enviarPropuesta(): void {
    this.mensajeExito = null;
    this.mensajeError = null;
    
    // Verificación básica
    if (!this.propuesta.titulo || !this.propuesta.detallePropuesto) {
        this.mensajeError = 'Por favor, rellena todos los campos obligatorios.';
        return;
    }
    
    this.obraService.addPropuesta(this.propuesta)
        .subscribe({
            next: (response) => {
                this.mensajeExito = response.mensaje || 'Propuesta enviada con éxito.';
                // Limpiar formulario
                this.propuesta = { titulo: '', tipo: 'Libro', detallePropuesto: '', usuarioId: 102 };
            },
            error: (err) => {
                this.mensajeError = 'Error al enviar la propuesta. La API no respondió.';
                console.error(err);
            }
        });
  }
}