import { Injectable } from '@nestjs/common';
import { MarketingService as MarketingModel } from './marketing.model';

@Injectable()
export class MarketingService {
  private services: MarketingModel[] = [
    { id: 1, name: 'Service 1', category: 'Category 1' },
    { id: 2, name: 'Service 2', category: 'Category 2' },
    { id: 3, name: 'Service 3', category: 'Category 1' }
  ];

  getServices(): MarketingModel[] {
    return this.services;
  }

  getServicesByCategory(category: string): MarketingModel[] {
    return this.services.filter(service => service.category === category);
  }
}
