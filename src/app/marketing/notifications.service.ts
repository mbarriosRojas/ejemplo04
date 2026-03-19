import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class NotificationsService {

  constructor(private http: HttpClient) { }

  getNotifications() {
    return this.http.get('https://example.com/api/notifications');
  }

  subscribeToNotifications() {
    return this.http.post('https://example.com/api/notifications/subscribe', {});
  }

}
