import { Component, OnInit } from '@angular/core';
import { Obra, ObraService } from '../../services/obra.service';
import { CommonModule } from '@angular/common'; 
import { FormsModule } from '@angular/forms'; 
import { RouterLink } from '@angular/router'; 

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink], // Importamos los módulos
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent implements OnInit {
  // Datos y estado de la búsqueda
  terminoBusqueda: string = '';
  tipoSeleccionado: string = 'todos'; // Valor inicial para el filtro
  obras: Obra[] = [];
  cargando: boolean = true;
  error: string | null = null;

  // Opciones del filtro (Requisito: buscar por Libros, Música o Películas)
  tiposContenido = [
    { value: 'todos', viewValue: 'Todos los Tipos' },
    { value: 'libro', viewValue: 'Libros' },
    { value: 'musica', viewValue: 'Música' },
    { value: 'pelicula', viewValue: 'Películas' }
  ];

  // Inyectamos el servicio de datos
  constructor(private obraService: ObraService) { }

  ngOnInit(): void {
    // Carga inicial al iniciar la página
    this.buscarObras();
  }

  buscarObras(): void {
    this.cargando = true;
    this.error = null;
    this.obras = [];

    // Prepara los parámetros para el servicio
    const termino = this.terminoBusqueda.trim() || null;
    const tipo = this.tipoSeleccionado !== 'todos' ? this.tipoSeleccionado : null;

    // Llama al servicio que a su vez llama a la API de .NET
    this.obraService.buscarObras(termino, tipo)
      .subscribe({
        next: (data) => {
          this.obras = data;
          this.cargando = false;
        },
        error: (err) => {
          console.error('Error al cargar las obras:', err);
          this.error = 'No se pudieron cargar las obras. Por favor, compruebe que el Backend (.NET API) está ejecutándose en http://localhost:5005.';
          this.cargando = false;
        }
      });
  }
}