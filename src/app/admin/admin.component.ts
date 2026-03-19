// Importaciones necesarias
import { Component, OnInit } from '@angular/core';
import { AdminService } from './admin.service';

// Decorador de componente
@Component({
  selector: 'app-admin',
  templateUrl: './admin.component.html',
  styleUrls: ['./admin.component.css']
})
export class AdminComponent implements OnInit {

  // Variables para almacenar datos
  contenido: any;

  // Constructor con inyección de dependencias
  constructor(private adminService: AdminService) { }

  // Método para obtener el contenido
  ngOnInit(): void {
    this.adminService.getContenido().subscribe((data) => {
      this.contenido = data;
    });
  }

  // Métodos para agregar, editar y eliminar contenido
  agregarContenido(contenido: any): void {
    this.adminService.agregarContenido(contenido).subscribe((data) => {
      console.log(data);
    });
  }

  editarContenido(contenido: any): void {
    this.adminService.editarContenido(contenido).subscribe((data) => {
      console.log(data);
    });
  }

  eliminarContenido(id: number): void {
    this.adminService.eliminarContenido(id).subscribe((data) => {
      console.log(data);
    });
  }
}
