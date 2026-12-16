import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards } from '@nestjs/common';
import { AppoinmentsService } from './appoinments.service.js';
import { CreateAppoinmentDto } from './dto/create-appoinment.dto.js';
import { UpdateAppoinmentDto } from './dto/update-appoinment.dto.js';
import { authJwtGuard } from '../auth/jwt-auth.guard.js';
import { CurrentUser  } from '../auth/cud.js'

@UseGuards(authJwtGuard)
@Controller('appoinments')
export class AppoinmentsController {
  constructor(private readonly appoinmentsService: AppoinmentsService) {}

  @Post()
  create(@CurrentUser('user') userId:number,
  @Body() createAppoinmentDto: CreateAppoinmentDto) {
    return this.appoinmentsService.create(createAppoinmentDto,userId);
  }

  @Get()
  findAll(@CurrentUser('user') userId:number,) {
    return this.appoinmentsService.getAppointments(userId);
  }

  @Get(':cuid')
  findOne(@Param('cuid') cuid: string) {
    return this.appoinmentsService.findOne(cuid);
  }

  @Patch(':cuid')
  update(@Param('cuid') cuid: string, @Body() updateAppoinmentDto: UpdateAppoinmentDto) {
    return this.appoinmentsService.update(cuid, updateAppoinmentDto);
  }

  @Delete(':id')
  remove(@Param('cuid') cuid: string) {
    return this.appoinmentsService.remove(cuid);
  }
}
