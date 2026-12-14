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
  ValidateIf,
} from 'class-validator';

import { Type } from 'class-transformer';
import { isString } from '@nestjs/common/internal';


export class AddOwner {

  @IsBoolean()
isGuest!:boolean

  @ValidateIf((g) => g.isGuest)
  @IsString()
  @IsNotEmpty()
name!:string
@ValidateIf((g) => g.isGuest)
  @IsString()
  @IsNotEmpty()
address!:string
@ValidateIf((g) => g.isGuest)
@IsString()
@IsOptional()
nid?:string
@ValidateIf((g) => g.isGuest)
@IsPhoneNumber('DZ')
phone!:string


}

export class AddPatientDTO {
  @IsString()
  @IsNotEmpty()
  petName!:string    
    @IsString()          
  age!:string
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
export class EditOwner{
 
  @IsBoolean()
isGuest!:boolean

  @ValidateIf((g) => g.isGuest)
  @IsString()
  @IsNotEmpty()
name!:string
@ValidateIf((g) => g.isGuest)
  @IsString()
  @IsNotEmpty()
address!:string
@ValidateIf((g) => g.isGuest)
@IsString()
nid?:string
@ValidateIf((g) => g.isGuest)
@IsPhoneNumber('DZ')
phone!:string


}

export class Editpatinet {
  @IsString()
  @IsOptional()
  petName?:string    
    @IsOptional()
    @IsString()          
  age?:string
    @IsString()
  @IsOptional()
  breed?:string
    @IsString()
  @IsOptional()
  species?:string 
  @IsOptional()
  @ValidateNested()
  @Type(()=> EditOwner)
  owner?:EditOwner

}

