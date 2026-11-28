import { PrismaService } from '../prisma/prisma.service.js';
import { CanActivate,ExecutionContext,Injectable,UnauthorizedException } from "@nestjs/common";
import type { Reflector } from '@nestjs/core';
import { Observable } from 'rxjs';

@Injectable()
export class RouteGuard implements CanActivate {
  constructor (
    private reflector:Reflector,
  ){}
  canActivate(
    context: ExecutionContext,)
  : boolean {
const roles = this.reflector.get("roles",context.getHandler(),)
if(!roles) return true;

const request = context.switchToHttp().getRequest();
 
const user = request.user;

return roles.includes(user.role)





    return true;
  }
}

