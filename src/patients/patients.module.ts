import { Module } from '@nestjs/common';
import { PatientsService } from './patients.service.js';
import { PatientsController } from './patients.controller.js';
import { PrismaModule } from '../prisma/prisma.module.js';
import { AuthModule } from '../auth/auth.module.js';
import { authJwtGuard } from '../auth/jwt-auth.guard.js';

@Module({
  imports:[PrismaModule,AuthModule],
  controllers: [PatientsController],
  providers: [PatientsService,authJwtGuard],
})
export class PatientsModule {}
