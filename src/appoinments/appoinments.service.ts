import { NotFoundException,BadRequestException } from '@nestjs/common';
import { PrismaService } from './../prisma/prisma.service.js';
import { Injectable } from '@nestjs/common';
import { CreateAppoinmentDto } from './dto/create-appoinment.dto.js';
import { UpdateAppoinmentDto } from './dto/update-appoinment.dto.js';

@Injectable()
export class AppoinmentsService {

  constructor(private readonly PrismaService : PrismaService){}

  async create(dto: CreateAppoinmentDto,userId:number) {

const userCheck = await this.PrismaService.db.orm.public.Clinic.where({userId:userId}).first()
if(!userCheck){
 throw new BadRequestException()
}




const date = new Date(dto.date)

if (isNaN(date.getTime())) {
  throw new BadRequestException("Invalid date");
}

const reason = dto.reason
const cuid = dto.cuid
const VNID = dto.nid


const findByCuid = await this.PrismaService.db.orm.public.Patient.where({cuid:cuid}).first()

if (!findByCuid){
  throw new  NotFoundException("paitnet not found")
}

const findById = await this.PrismaService.db.orm.public.Vet.where({nid:VNID}).first()

if (!findById){
  throw new NotFoundException()
}

const PID = findByCuid.id
const VID = findById!.id

if (!findByCuid.clinicId || findById.clinicId !== userCheck.id ) {

  throw new NotFoundException()

}

const newAppointment = await this.PrismaService.db.orm.public.Appointment.create({
date:date,
reason:reason,
patientID:PID,
vetID:VID,
status:'CONFIRMED',


});

return {message:"appoinment was created succfully",newAppointment}
  }

  async getAppointments(userId:number) {

    const checkID = await this.PrismaService.db.orm.public.Clinic.where({userId:userId}).first()
if (!checkID){

  throw new NotFoundException()
}


const appoinResult = await this.PrismaService.db.orm.public.Appointment.where((l)=> l.vet.some((v)=> v.clinic.some({userId:userId}),),).all();

return appoinResult;
  }

  findOne(cuid: string) {
    return `This action returns a #${cuid} appoinment`;
  }

  update(cuid:string, updateAppoinmentDto: UpdateAppoinmentDto) {
    return `This action updates a #${cuid} appoinment`;
  }

  remove(cuid:string) {
    return `This action removes a #${cuid} appoinment`;
  }
}
