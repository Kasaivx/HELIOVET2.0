import { Module } from '@nestjs/common';
import { AppoinmentsService } from './appoinments.service.js';
import { AppoinmentsController } from './appoinments.controller.js';
import { AuthModule } from '../auth/auth.module.js';
import { PrismaModule } from '../prisma/prisma.module.js';
import { authJwtGuard } from '../auth/jwt-auth.guard.js';

@Module({
  imports:[PrismaModule,AuthModule],
  controllers: [AppoinmentsController],
  providers: [AppoinmentsService,authJwtGuard],
})
export class AppoinmentsModule {}
