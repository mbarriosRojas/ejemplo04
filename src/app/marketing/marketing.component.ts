// Importaciones necesarias
import { Component, OnInit } from '@angular/core';
import { MarketingService } from './marketing.service';

// Decorador de componente
@Component({
  selector: 'app-marketing',
  templateUrl: './marketing.component.html',
  styleUrls: ['./marketing.component.css']
})
export class MarketingComponent implements OnInit {

  // Variables para almacenar datos
  contenido: any;

  // Constructor con inyección de dependencias
  constructor(private marketingService: MarketingService) { }

  // Método para obtener el contenido
  ngOnInit(): void {
    this.marketingService.getContenido().subscribe((data) => {
      this.contenido = data;
    });
  }

  // Método para editar el contenido
  editarContenido(contenido: any): void {
    this.marketingService.editarContenido(contenido).subscribe((data) => {
      console.log(data);
    });
  }
}
