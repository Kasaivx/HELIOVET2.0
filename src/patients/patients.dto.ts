import {
  IsEmail,
  IsNotEmpty,
  IsPhoneNumber,
  IsString,
  IsStrongPassword,
  Matches,
  MaxLength,
  Length,
  IsIn,
  IsNumber,
  Max,
  Min,
  ValidateNested,
  IsDefined,
  isNotEmpty,
} from 'class-validator';

import { Type } from 'class-transformer';
import { isString } from '@nestjs/common/internal';

export class AddOwner {

name!:string
address:string
isGuest:boolean
nid:string

@IsPhoneNumber('DZ')
phone!:string


}

export class AddPatientDTO {

  petName!:string                 
  age!:number
  breed!:string
  species!:string   
  owner!:AddOwner

}


