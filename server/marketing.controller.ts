import { Controller, Get, Query } from '@nestjs/common';
import { MarketingService } from './marketing.service';

@Controller('marketing')
export class MarketingController {
  constructor(private marketingService: MarketingService) {}

  @Get('services')
  getServices(): any[] {
    return this.marketingService.getServices();
  }

  @Get('services/by-category')
  getServicesByCategory(@Query('category') category: string): any[] {
    return this.marketingService.getServicesByCategory(category);
  }
}
