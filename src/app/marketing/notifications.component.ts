import { Component, OnInit } from '@angular/core';
import { NotificationsService } from './notifications.service';

@Component({
  selector: 'app-notifications',
  template: `
    <button (click)="subscribeToNotifications()">Suscribirse</button>
    <ul>
      <li *ngFor="let notification of notifications">{{ notification.email }}</li>
    </ul>
  `
})
export class NotificationsComponent implements OnInit {
  notifications = [];

  constructor(private notificationsService: NotificationsService) { }

  ngOnInit(): void {
    this.notificationsService.getNotifications().subscribe(notifications => {
      this.notifications = notifications;
    });
  }

  subscribeToNotifications() {
    this.notificationsService.subscribeToNotifications().subscribe(response => {
      console.log(response);
    });
  }
}
