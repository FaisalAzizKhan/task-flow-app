import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UsersModule } from './modules/users/users.module';
import { TaskModule } from './modules/task/task.module';
import { PrismaModule } from '../prisma/prisma.module';

@Module({
  imports: [UsersModule, TaskModule, PrismaModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
