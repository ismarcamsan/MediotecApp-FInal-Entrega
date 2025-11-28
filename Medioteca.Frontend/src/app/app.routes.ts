import { Routes, Router, UrlTree } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { DetalleObraComponent } from './pages/detalle-obra/detalle-obra.component';
import { PropuestaComponent } from './pages/propuesta/propuesta.component';
import { LoginComponent } from './pages/login/login.component'; 
import { AdminComponent } from './pages/admin/admin.component';
import { AuthService } from './services/auth.service';
import { inject } from '@angular/core';


const isLoggedInGuard = (): boolean | UrlTree => {
    const authService = inject(AuthService);
    const router = inject(Router);

    if (authService.isLogged) {
        return true;
    }

    // Si no está logueado, redirige explícitamente a /login
    return router.parseUrl('/login');
};


const isAdminGuard = (): boolean | UrlTree => {
    const authService = inject(AuthService);
    const router = inject(Router);

    if (authService.currentUserRole === 'Administrador') {
        return true;
    }
    
    // Si no es Admin, lo enviamos al Home o a Login
    // Optamos por enviarlo al Home, ya que puede estar logueado.
    return router.parseUrl('/home'); 
};

export const routes: Routes = [
    {
        // 1. FORZAMOS la redirección de la raíz al login
        path: '',
        redirectTo: 'login',
        pathMatch: 'full'
    },
    {
        path: 'login', 
        component: LoginComponent,
        title: 'Medioteca - Iniciar Sesión'
    },
    {
        
        path: 'home',
        component: HomeComponent,
        title: 'Medioteca - Búsqueda'
    },
    {
        path: 'detalle/:id',
        component: DetalleObraComponent,
        title: 'Detalle de Obra'
    },
    {
        path: 'propuesta',
        component: PropuestaComponent,
        title: 'Agregar Propuesta',
       // canActivate: [() => inject(AuthService).isLogged],
        canActivate: [isLoggedInGuard]
    },
    { 
        path: 'admin', 
        component: AdminComponent, 
        title: 'Medioteca - Administración',
        // Este "guardia" verifica si el rol es Administrador (ID 101)
        //canActivate: [() => inject(AuthService).currentUserRole === 'Administrador'] 
        canActivate: [isAdminGuard]
    },
    // Redirigir cualquier cosa no reconocida al login
    {
        path: '**',
        redirectTo: 'login',
        pathMatch: 'full'
    }
];