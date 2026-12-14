import { Body, Controller, Post, UseGuards,Get,Param,Delete,Patch} from '@nestjs/common';
import { PatientsService } from './patients.service.js';
import { AddPatientDTO, Editpatinet } from './patients.dto.js';
import { authJwtGuard } from '../auth/jwt-auth.guard.js';
import { CurrentUser  } from '../auth/cud.js'

 interface AuthenticatedRequest extends Request {
  user: {
    user: number;
    role: string;
  };
}
@Controller('patients')
@UseGuards(authJwtGuard)
export class PatientsController {
  constructor(private readonly patientsService: PatientsService) {}


  @Get()
 
  getPatintRT( @CurrentUser('user') userId:number){
    return this.patientsService.getPatient(userId)
  }
  @Get(":cuid")
  patientProfileRT(@Param("cuid") cuid:string,
 @CurrentUser('user') userId:number){
return this.patientsService.getProfiles(cuid,userId)

  }

 
@Post()
createPatient(
  @CurrentUser('user') userId:number,
  @Body() dto:AddPatientDTO){
 return this.patientsService.creatPatient(dto, userId)
}

@Delete(':cuid')

delPatient(@Param("cuid") cuid:string,
   @CurrentUser('user') userId:number){
    return this.patientsService.deletePatinte(cuid,userId)
  }

  @Patch(':cuid')
  editPatient(@Param('cuid') cuid:string,
@CurrentUser('user') userId:number,
@Body() dto:Editpatinet){
return this.patientsService.updatePatinet(dto,cuid,userId)


}


}
