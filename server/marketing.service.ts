import { Injectable } from '@nestjs/common';
import { Model } from 'mongoose';

@Injectable()
export class MarketingService {
  constructor(@InjectModel('Service') private readonly serviceModel: Model<any>) {}

  async getServices() {
    // Lógica de obtención de servicios
  }

  // Agregar lógica para el envío de notificaciones
  async sendNotification() {
    // Lógica de envío de notificaciones
  }
}
