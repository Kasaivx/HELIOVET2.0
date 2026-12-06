import { Body, Controller, Post, UseGuards,Get,Param,Req} from '@nestjs/common';
import { PatientsService } from './patients.service.js';
import { AddPatientDTO } from './patients.dto.js';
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
return this.patientsService.getPatient

  }

 
@Post()
createPatient(
  @Req() req: AuthenticatedRequest,
  @Body() dto:AddPatientDTO){
console.log("route was hit")
 return this.patientsService.creatPatient(dto, req.user.user)
}


}
