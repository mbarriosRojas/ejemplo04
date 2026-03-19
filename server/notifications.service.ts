import { Injectable } from '@nestjs/common';
import { Model } from 'mongoose';

@Injectable()
export class NotificationsService {
  constructor(@InjectModel('Notification') private readonly notificationModel: Model<any>) {}

  async subscribe() {
    // Lógica de suscripción a notificaciones
    const notification = new this.notificationModel({ email: 'example@example.com' });
    await notification.save();
    return { message: 'Suscripción exitosa' };
  }

  async getNotifications() {
    // Lógica de obtención de notificaciones
    const notifications = await this.notificationModel.find().exec();
    return notifications;
  }
}
