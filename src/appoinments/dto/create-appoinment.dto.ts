import { Type } from "class-transformer";
import { IsDate, IsDateString, IsEmpty } from "class-validator";
import {IsEmail,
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
  ValidateIf} from "class-validator";

export class CreateAppoinmentDto {
@IsDateString()
@IsNotEmpty()
date:string
@IsString()
@IsNotEmpty()
reason:string
@IsNotEmpty()
@IsString()
cuid:string

@IsNotEmpty()
@IsString()
nid:string
}
