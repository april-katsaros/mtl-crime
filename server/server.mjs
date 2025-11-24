import express from 'express';
import compression from 'compression';
import crimeInfoRouter from './routers/crimeInfo.mjs';
import swaggerJSDoc from 'swagger-jsdoc';
import swaggerUi from 'swagger-ui-express';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const clientDistPath = path.resolve(__dirname, '../client/dist');

const swaggerDefinition = {
  openapi: '3.0.0',
  info: {
    title: 'Crime Data in Montreal Area from 2020 to 2021 API',
    version: '1.0.0',
  },
  servers: [
    {
      url: 'http://localhost:3000',
      description: 'Local Development Server'
    }
  ]
};

const options = {
  swaggerDefinition,
  apis: ['./routers/*.mjs'],
};

const swaggerSpec = swaggerJSDoc(options);

const API_VERSION = '/api/v1';

const app = express();

app.use(compression());

app.use(express.static(clientDistPath));

app.use(`${API_VERSION}/crimes`, crimeInfoRouter);

app.use(`${API_VERSION}/docs`, swaggerUi.serve, swaggerUi.setup(swaggerSpec));

app.use((req, res) => {
  res.status(404).json({code: 404, message: 'Not Found'});
});

/* eslint-disable-next-line no-unused-vars */
app.use((err, req, res, next) => {
  console.error(err.message);
  console.error(err.stack);
  res.status(500).json({code: 500, message: err.message});
});

export default app;