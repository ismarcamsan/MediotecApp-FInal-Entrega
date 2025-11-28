import { Component, OnInit } from '@angular/core';
import { ActivatedRoute , RouterLink} from '@angular/router';
import { Obra, ObraService } from '../../services/obra.service';
import { CommonModule, DatePipe } from '@angular/common';

@Component({
  selector: 'app-detalle-obra',
  standalone: true,
  imports: [CommonModule, DatePipe, RouterLink], 
  templateUrl: './detalle-obra.component.html',
  styleUrl: './detalle-obra.component.css'
})
export class DetalleObraComponent implements OnInit {
  obra: Obra | undefined;
  cargando: boolean = true;
  error: string | null = null;
  
  // Inyectamos la ruta activa (para leer el ID) y el servicio de obras
  constructor(
    private route: ActivatedRoute,
    private obraService: ObraService
  ) {}

  ngOnInit(): void {
    // Suscribirse a los cambios de parámetros de la ruta (el ID)
    this.route.paramMap.subscribe(params => {
      const idString = params.get('id');
      const id = idString ? +idString : 0; // Convertir el ID a número

      if (id > 0) {
        this.getDetalleObra(id);
      } else {
        this.error = 'ID de obra no válido.';
        this.cargando = false;
      }
    });
  }

  getDetalleObra(id: number): void {
    this.cargando = true;
    this.error = null;
    
    // Llama al GET http://localhost:5005/api/Obras/ID
    this.obraService.getObraById(id)
      .subscribe({
        next: (data) => {
          this.obra = data;
          this.cargando = false;
        },
        error: (err) => {
          console.error('Error al obtener el detalle:', err);
          this.error = 'No se pudo encontrar la obra o el Backend no está respondiendo.';
          this.cargando = false;
        }
      });
  }

  // Ayuda a determinar qué datos específicos mostrar según el tipo de obra
  getSpecificDetails(): { label: string, value: string | number | undefined }[] {
    if (!this.obra) return [];

    const details = [];

    // Detalle específico para Libros
    if (this.obra.tipo === 'Libro') {
        details.push({ label: 'ISBN', value: this.obra.isbn });
        details.push({ label: 'Autor', value: this.obra.autor });
    } 
    // Detalle específico para Música
    else if (this.obra.tipo === 'Musica') {
        details.push({ label: 'Artista', value: this.obra.artista });
        details.push({ label: 'Género', value: this.obra.genero });
    } 
    // Detalle específico para Películas
    else if (this.obra.tipo === 'Pelicula') {
        details.push({ label: 'Director', value: this.obra.director });
        details.push({ label: 'Duración (min)', value: this.obra.duracionMinutos });
    }

    return details;
  }
}