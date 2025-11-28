import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

// Define la estructura de datos que esperamos de la API (.NET Models)
export interface Obra {
  id: number;
  titulo: string;
  resumen: string;
  fechaPublicacion: Date;
  //urlImagen: string;
  tipo: string;
  // Propiedades específicas para mostrar en detalle:
  isbn?: string;
  autor?: string;
  artista?: string;
  director?: string;
  genero?: string;
  duracionMinutos?: number;
}

export interface Propuesta {
    titulo: string;
    tipo: string;
    detallePropuesto: string;
    usuarioId: number; // Simulamos que es el usuario 102 (Socio Prueba)
}

@Injectable({
  providedIn: 'root'
})
export class ObraService {
  
  private apiUrl = environment.apiUrl + '/Obras'; 

  constructor(private http: HttpClient) { }

  //Búsqueda y filtrado
  buscarObras(terminoBusqueda: string | null, tipo: string | null): Observable<Obra[]> {
    let params = new HttpParams();
    
    // Si hay término de búsqueda, lo añade a los parámetros de la URL (?terminoBusqueda=...)
    if (terminoBusqueda) {
      params = params.set('terminoBusqueda', terminoBusqueda);
    }
    
    // Si hay tipo, lo añade a los parámetros de la URL (?tipo=...)
    if (tipo) {
      params = params.set('tipo', tipo);
    }
    
    // Llama al GET http://localhost:5005/api/Obras
    return this.http.get<Obra[]>(this.apiUrl, { params });
  }

  //Obtener detalles de una obra por ID
  getObraById(id: number): Observable<Obra> {
    // Llama al GET http://localhost:5005/api/Obras/ID
    return this.http.get<Obra>(`${this.apiUrl}/${id}`);
  }

  addPropuesta(propuesta: Propuesta): Observable<any> {
    // Llama al POST http://localhost:5005/api/Obras/propuesta
    return this.http.post(`${this.apiUrl}/propuesta`, propuesta);
  }
}