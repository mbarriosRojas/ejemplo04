import { Request, Response } from 'express';
import MarketingModel from './marketing.model';

const marketingModel = new MarketingModel();

export default {
  getMarketingServices: async (req: Request, res: Response) => {
    try {
      const marketingServices = await marketingModel.getMarketingServices();
      res.send(marketingServices);
    } catch (error) {
      console.error(error);
      res.status(500).send('Error al obtener servicios de marketing');
    }
  }
};
