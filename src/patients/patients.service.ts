import { error } from 'console';
import { AddPatientDTO } from './patients.dto.js';
import { Injectable, NotFoundException,BadRequestException } from '@nestjs/common';
import { PrismaService } from './../prisma/prisma.service.js';
import { OnanoidGEN } from '../auth/security/nanoid.service.js';
import { OWNERregisterDTO } from '../auth/regester.dto.js';

@Injectable()
export class PatientsService {

    constructor(
         private readonly PrismaService : PrismaService
    ){}


async getPatient(userId:number){

    try{

    const getfunc = await this.PrismaService.db.orm.public.Patient.where((p)=>p.appointments.some((a)=>a.vet.some({userId}),),).select('petName',"age","breed","species","createdAt").include("owner",(owner)=> owner.select("name","isGuest")).all()


console.log("RESULT:", getfunc);
console.log("TYPE:", typeof getfunc);
console.log("IS ARRAY:", Array.isArray(getfunc));

    if (!getfunc.length){
    throw new NotFoundException('no patients was found')   
    }
    
   return getfunc


}catch(err:any){
        throw new BadRequestException(err.message);
      }
}




async getProfiles(cuid:string,userId:number){
try{
    const getprofilefunc = await this.PrismaService.db.orm.public.Patient.where({ cuid: cuid })
    .where((p) => p.appointments.some(
        (v) => v.vet.some(
            (c) => c.userId.eq(userId)))).select('petName','age','species','breed','createdAt',).include('owner',(owner)=> owner.select('name','phone','address','nid',"isGuest")).first()

if (!getprofilefunc){
    throw new NotFoundException('no patients was found')   
    }
    
return getprofilefunc

}catch (error) {
  if (error instanceof Error) {
    throw new BadRequestException(error.message);
  }

}
}

async creatPatient(dto: AddPatientDTO, userId: number){

const nano = OnanoidGEN()
console.log(nano)

    const PN = dto.petName
    const BRD = dto.breed
    const SPCS = dto.species
    const age = dto.age
    const OWNR = dto.owner.name
    const isG = dto.owner.isGuest
    const address = dto.owner.address
    const NID = dto.owner.nid
    const phoneNum = dto.owner.phone /*const cuid = Request.user.cuid*/



    
         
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
    nid:NID!,



}),






    })
    const result = await this.PrismaService.db.orm.public.Patient.where
    ({id:creatpet.id}).include
    ("owner",
        (owner)=> owner.select
        ("name","address","nid","phone","isGuest"))
        .first()
    return result

return {message:"patient was created succufully",
    pet:creatpet,
    owner:result?.owner
};


}}

