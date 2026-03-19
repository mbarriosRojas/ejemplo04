import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class MarketingService {

  constructor(private http: HttpClient) { }

  getServices() {
    return this.http.get('https://example.com/api/services');
  }

  // Agregar lógica para la suscripción y recepción de notificaciones
  subscribeToNotifications() {
    return this.http.post('https://example.com/api/notifications/subscribe', {});
  }

}
