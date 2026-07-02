import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { Logger } from '@nestjs/common/services/logger.service';
import { logInfo, serverPort } from './common/bootstrap/app.bootstrap';

const logger = new Logger('Bootstrap');

async function bootstrap() {
    const app = await NestFactory.create(AppModule, {
    logger: ['error', 'warn', 'log', 'debug'],
    bodyParser: false,
  });
 
  await app.listen(serverPort);    logger.log(logInfo.success);
}
bootstrap();
