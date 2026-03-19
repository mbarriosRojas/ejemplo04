import express, { Request, Response } from 'express';
import marketingController from './marketing.controller';

const app = express();
const port = 3000;

app.use(express.json());

app.get('/marketing', marketingController.getMarketingServices);

app.listen(port, () => {
  console.log(`Servidor escuchando en el puerto ${port}`);
});
