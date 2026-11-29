import { INestApplication } from '@nestjs/common';
import { json, urlencoded } from 'express';
import cookieParser from 'cookie-parser';
import { HttpExceptionFilter } from '../utils';

export const GLOBAL_PREFIX = 'api';

export function configureApp(app: INestApplication): INestApplication {
  app.enableCors({
    origin: process.env.CLIENT_URL,
    credentials: true,
  });
  app.use(cookieParser());
  app.useGlobalFilters(new HttpExceptionFilter());
  app.setGlobalPrefix(GLOBAL_PREFIX);
  app.use(json({ limit: '10mb' }));
  app.use(urlencoded({ extended: true, limit: '10mb' }));
  return app;
}
