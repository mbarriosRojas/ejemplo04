// Importaciones necesarias
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

// Decorador de servicio
@Injectable({
  providedIn: 'root'
})
export class AdminService {

  // Variable para almacenar la URL del backend
  private urlBackend: string = 'http://localhost:3000';

  // Constructor con inyección de dependencias
  constructor(private http: HttpClient) { }

  // Método para obtener el contenido
  getContenido(): any {
    return this.http.get(`${this.urlBackend}/contenido`);
  }

  // Métodos para agregar, editar y eliminar contenido
  agregarContenido(contenido: any): any {
    return this.http.post(`${this.urlBackend}/contenido`, contenido);
  }

  editarContenido(contenido: any): any {
    return this.http.put(`${this.urlBackend}/contenido/${contenido.id}`, contenido);
  }

  eliminarContenido(id: number): any {
    return this.http.delete(`${this.urlBackend}/contenido/${id}`);
  }
}
