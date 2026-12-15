import { error } from 'console';
import { AddPatientDTO, Editpatinet } from './patients.dto.js';
import { Injectable, NotFoundException,BadRequestException } from '@nestjs/common';
import { PrismaService } from './../prisma/prisma.service.js';
import { GnanoidGEN,OnanoidGEN} from '../auth/security/nanoid.service.js';
import { OWNERregisterDTO } from '../auth/regester.dto.js';

@Injectable()
export class PatientsService {

    constructor(
         private readonly PrismaService : PrismaService
    ){}


async getPatient(userId:number){

    try{

    const getfunc = await this.PrismaService.db.orm.public.Patient.where((c)=>c.clinic.some((u)=>u.user.some({id:userId}),),).select('cuid','petName',"age","breed","species","createdAt").include("owner",(owner)=> owner.select("name","isGuest")).all()


console.log("RESULT:", getfunc);
console.log("TYPE:", typeof getfunc);
console.log("IS ARRAY:", Array.isArray(getfunc));
console.log(userId,userId)

   
    
   return getfunc


}catch(err:any){
        throw new BadRequestException(err.message);
      }
}




async getProfiles(cuid:string,userId:number){
try{
    const getprofilefunc = await this.PrismaService.db.orm.public.Patient.where({ cuid: cuid }).where((c)=> c.clinic.some((u)=> u.user.some({id:userId}))).select("cuid","petName","age","species","breed","createdAt").include("owner",(owner)=> owner.select("name","phone","address","isGuest","nid")).first()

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

const checkClinic = await this.PrismaService.db.orm.public.Clinic.where({userId:userId}).first()
if(!checkClinic){
 throw new BadRequestException()
}


    const PN = dto.petName
    const BRD = dto.breed
    const SPCS = dto.species
    const age = dto.age
    const ownerName = dto.owner.name
    const isG = dto.owner.isGuest
    const address = dto.owner.address
    const NID = dto.owner.nid
    const phoneNum = dto.owner.phone 
    const clinicId = checkClinic.id



    
         
    const creatpet = await this.PrismaService.db.orm.public.Patient.create({
    petName:PN,
    age:age,
    breed:BRD,
    species:SPCS,
    clinicId:clinicId,
     owner:isG ?(owner) => 
    owner.create([{
    name:ownerName,
    isGuest:isG,
    address:address,
    phone:phoneNum,
    nid:GnanoidGEN()
}]):(owner) => owner.connect({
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



}



async deletePatinte (cuid:string,userId:number){


    const del = await this.PrismaService.db.orm.public.Patient.where({cuid}).where((c)=> c.clinic.some((u)=> u.user.some({id:userId}),),).delete();

return {message:"patient was deleted succfully",del}

}


async updatePatinet (dto:Editpatinet,cuid:string,userId:number){

 const PN = dto.petName
    const BRD = dto.breed
    const SPCS = dto.species
    const age = dto.age
    const ownerName = dto.owner?.name
    const isG = dto.owner?.isGuest
    const address = dto.owner?.address
    const NID = dto.owner?.nid
    const phoneNum = dto.owner?.phone 


const updt = await this.PrismaService.db.orm.public.Patient.where({cuid:cuid}).where((c)=> c.clinic.some((u)=> u.user.some({id:userId}),),).update({
petName:PN,
species:SPCS,
breed:BRD,
age:age,
 owner:isG ?(owner)=> owner.update({
    name:ownerName,
    address:address,
    nid:NID,
    phone:phoneNum,
}):(owner)=> owner.connect({
    nid:NID!,
})
}

)

      const result = await this.PrismaService.db.orm.public.Patient.where
    ({cuid:updt?.cuid}).include
    ("owner",
        (owner)=> owner.select
        ("name","address","nid","phone","isGuest"))
        .first()
    return result

return {message:"patient was created succufully",
    pet:updt,
    owner:result?.owner
};
}







}
