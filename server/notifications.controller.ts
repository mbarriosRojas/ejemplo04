import { Controller, Post, Get } from '@nestjs/common';
import { NotificationsService } from './notifications.service';

@Controller('notifications')
export class NotificationsController {
  constructor(private readonly notificationsService: NotificationsService) {}

  @Post('subscribe')
  subscribe() {
    return this.notificationsService.subscribe();
  }

  @Get()
  getNotifications() {
    return this.notificationsService.getNotifications();
  }
}
