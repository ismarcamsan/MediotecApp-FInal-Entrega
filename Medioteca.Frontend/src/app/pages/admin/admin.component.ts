import { Component, OnInit } from '@angular/core';
import { Router , RouterLink} from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../services/auth.service';
import { HttpClient } from '@angular/common/http';


// Interfaz para los datos que vienen del Backend
interface Usuario {
    id: number;
    nombre: string;
    email: string;
    rol: string;
    habilitado: boolean;
}

@Component({
  selector: 'app-admin',
  standalone: true,
  imports: [CommonModule, FormsModule,RouterLink],
  templateUrl: './admin.component.html',
  styleUrl: './admin.component.css'
})
export class AdminComponent implements OnInit {
  usuarios: Usuario[] = [];
  mensajeEstado: string | null = null;
  error: string | null = null;
  
  
  private apiUrl = 'http://localhost:5005/api/Administracion';

  constructor(
    private router: Router,
    private authService: AuthService,
    private http: HttpClient
  ) {}

  ngOnInit(): void {
    // 1. **SEGURIDAD: Guardia de Rol**
    // Solo si el usuario es Administrador (ID 101) puede acceder.
    if (this.authService.currentUserRole !== 'Administrador') {
      alert('Acceso denegado. Solo los Administradores pueden ver este panel.');
      this.router.navigate(['/home']); 
      return; 
    }
    
    this.cargarUsuarios();
  }

  cargarUsuarios(): void {
    this.error = null;
    this.http.get<Usuario[]>(`${this.apiUrl}/usuarios`)
      .subscribe({
        next: (data) => {
          this.usuarios = data;
        },
        error: (err) => {
          this.error = 'Error al cargar usuarios. Asegúrese de que la API está funcionando.';
          console.error(err);
        }
      });
  }

  deshabilitarUsuario(id: number): void {
    if (id === 101) {
        this.mensajeEstado = null;
        this.error = 'ERROR: No se puede deshabilitar la cuenta de Administrador principal (ID 101).';
        return;
    }
    this.mensajeEstado = null;
    
    if (confirm('¿Está seguro de que desea deshabilitar esta cuenta?')) {
        // Llama al POST /api/Administracion/deshabilitar/{id}
        this.http.post(`${this.apiUrl}/deshabilitar/${id}`, {})
            .subscribe({
                next: (response: any) => {
                    this.mensajeEstado = response.mensaje;
                    this.cargarUsuarios(); // Recargar la lista para reflejar el cambio
                },
                error: (err) => {
                    this.mensajeEstado = 'Error: ' + (err.error.mensaje || 'Hubo un problema.');
                }
            });
    }
  }
  habilitarUsuario(id: number): void {
    this.mensajeEstado = null;
    
    if (confirm('¿Está seguro de que desea habilitar esta cuenta?')) {
        // Llama al POST /api/Administracion/habilitar/{id}
        this.http.post(`${this.apiUrl}/habilitar/${id}`, {})
            .subscribe({
                next: (response: any) => {
                    this.mensajeEstado = response.mensaje;
                    this.cargarUsuarios(); // Recargar la lista
                },
                error: (err) => {
                    this.mensajeEstado = 'Error: ' + (err.error?.mensaje || 'Hubo un problema.');
                }
            });
    }
}
}