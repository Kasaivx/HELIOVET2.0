import { PartialType } from '@nestjs/mapped-types';
import { CreateAppoinmentDto } from './create-appoinment.dto.js';

export class UpdateAppoinmentDto extends PartialType(CreateAppoinmentDto) {}
