import { NestFactory } from '@nestjs/core';
import type { IncomingMessage, ServerResponse } from 'http';
import { AppModule } from './app/app.module';
import { configureApp } from './app/configure-app';

type RequestListener = (req: IncomingMessage, res: ServerResponse) => void;

// Reuse the Nest app across invocations of the same warm function instance.
let listener: Promise<RequestListener> | undefined;

async function createListener(): Promise<RequestListener> {
  const app = configureApp(await NestFactory.create(AppModule));
  await app.init();
  return app.getHttpAdapter().getInstance();
}

export default async function handler(
  req: IncomingMessage,
  res: ServerResponse
) {
  listener ??= createListener().catch((error) => {
    listener = undefined;
    throw error;
  });
  (await listener)(req, res);
}
