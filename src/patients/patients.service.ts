import { AddPatientDTO } from './patients.dto.js';
import { Injectable, NotFoundException,BadRequestException } from '@nestjs/common';
import { PrismaService } from './../prisma/prisma.service.js';
import { OnanoidGEN } from '../auth/security/nanoid.service.js';

@Injectable()
export class PatientsService {

    constructor(
         private readonly PrismaService : PrismaService
    ){}

async getPatient(userId:string){

    try{

    const getfunc = await this.PrismaService.db.orm.public.Patient.where((p)=>p.appointments.some((a)=>a.vet.some({userId}),),).select('petName',"age","breed","species","createdAt").include("owner",(owner)=> owner.select("name","isGuest")).all()


    if (!getfunc.length){
    throw new NotFoundException('no patients was found')   
    }
    
   return getfunc


}catch(err:any){
        throw new BadRequestException(err.message);
      }
    

}

async creatPatient(dto:AddPatientDTO){


       
   


    const PN = dto.petName
    const BRD = dto.breed
    const SPCS = dto.species
    const age = dto.age
    const OWNR = dto.owner.name
    const isG = dto.owner.isGuest
    const address = dto.owner.address
    const nid = dto.owner.nid
    const phoneNum = dto.owner.phone
    /*const cuid = Request.user.cuid*/

       const findbyNid = await this.PrismaService.db.orm.public.Owner.where({nid:nid}).first()

          
    
          if (!findbyNid){
            throw new BadRequestException('nid was notfound')
          }   
    
         




    const creatpet = await this.PrismaService.db.orm.public.Patient.create({
    petName:PN,
    age:age,
    breed:BRD,
    species:SPCS,
     owner:isG ?(owner) => 
    owner.create({
    name:OWNR,
    isGuest:isG,
    address:address,
    phone:phoneNum,
    nid:OnanoidGEN()
}):(owner) => owner.connect({
    nid:nid,

})












    })

}}

