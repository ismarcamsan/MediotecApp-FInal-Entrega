import { Injectable } from '@angular/core';
import { Router } from '@angular/router';

// Este objeto simula los datos que vendrían del Backend al hacer login
interface UsuarioSimulado {
    id: number;
    nombre: string;
    rol: 'Administrador' | 'Socio' | 'Anonimo';
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  // Base de datos de usuarios simulada (mismos IDs que en el Backend)
  private readonly USUARIOS: UsuarioSimulado[] = [
    { id: 101, nombre: 'Admin Global', rol: 'Administrador' },
    { id: 102, nombre: 'Socio Prueba', rol: 'Socio' },
    { id: 0, nombre: 'Anónimo', rol: 'Anonimo' } // Usuario por defecto (No logueado)
  ];

  private usuarioActual: UsuarioSimulado = this.USUARIOS[2]; // Inicialmente Anónimo

  constructor(private router: Router) {
    // Intentar recuperar el estado del LocalStorage al iniciar
    const storedId = localStorage.getItem('currentUserId');
    if (storedId) {
        this.loginSimulado(+storedId);
    }
  }

  // Simula la llamada a la API para verificar credenciales
  loginSimulado(id: number): boolean {
    const usuarioEncontrado = this.USUARIOS.find(u => u.id === id);
    
    if (usuarioEncontrado) {
      this.usuarioActual = usuarioEncontrado;
      localStorage.setItem('currentUserId', usuarioEncontrado.id.toString());
      console.log('Usuario logueado:', this.usuarioActual);
      return true;
    }
    
    return false;
  }

  logout(): void {
    this.usuarioActual = this.USUARIOS[2]; // Vuelve a ser Anónimo
    localStorage.removeItem('currentUserId');
    this.router.navigate(['/login']);
  }
  
  // Métodos para verificar el estado y los roles
  get isLogged(): boolean {
    return this.usuarioActual.rol !== 'Anonimo';
  }
  
  get currentUserId(): number {
    return this.usuarioActual.id;
  }

  get currentUserRole(): string {
    return this.usuarioActual.rol;
  }
}