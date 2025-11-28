import { Component , OnInit} from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../services/auth.service'; 
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, CommonModule], 
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent implements OnInit {
  // El usuario introducirá un ID, que simularemos como una credencial
  idInput: number | null = null; 
  mensajeError: string | null = null;

  // Inyección de dependencia
  constructor(private authService: AuthService, private router: Router) {
    
  }
  ngOnInit(): void {
   
    if (this.authService.isLogged) {
        this.authService.logout();
    }
  }

  iniciarSesion(): void {
    this.mensajeError = null;
    if (this.idInput === null) {
        this.mensajeError = "Por favor, introduce un ID simulado.";
        return;
    }
    
    const exito = this.authService.loginSimulado(this.idInput);
    
    if (exito) {
      
        // REDIRECCIÓN TRAS EL ÉXITO
        this.router.navigate(['/home']); 
      
    } else {
        this.mensajeError = "ID no válido. Usa 101 (Admin) o 102 (Socio).";
 }
  }
}