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
  IsBoolean,
  IsInt,
  IsOptional,
} from 'class-validator';

import { Type } from 'class-transformer';
import { isString } from '@nestjs/common/internal';

export class AddOwner {
  @IsString()
  @IsNotEmpty()
name!:string
  @IsString()
  @IsNotEmpty()
address:string
  @IsBoolean()
isGuest:boolean
@IsString()
@IsOptional()
nid?:string
@IsPhoneNumber('DZ')
phone!:string


}

export class AddPatientDTO {
  @IsString()
  @IsNotEmpty()
  petName!:string    
    @IsInt()
  @Min(0)             
  age!:number
    @IsString()
  @IsNotEmpty()
  breed!:string
    @IsString()
  @IsNotEmpty()
  species!:string   
  @ValidateNested()
  @Type(()=> AddOwner)
  owner!:AddOwner

}


