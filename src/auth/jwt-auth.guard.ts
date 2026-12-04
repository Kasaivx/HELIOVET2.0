import { JwtService } from '@nestjs/jwt';

import { CanActivate,ExecutionContext,Injectable,UnauthorizedException } from "@nestjs/common";


@Injectable()
export class authJwtGuard implements CanActivate {

    constructor(private readonly jwtService:JwtService){}
 async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest();

   const header = request.headers.authorization;
   console.log('Authorization header:', JSON.stringify(header));

   if(!header || !header.startsWith('Bearer ')){
    throw new UnauthorizedException();

   }

   const token = header.split(' ')[1];

   const token2 = header?.startsWith('Bearer ')
  ? header.slice(7).trim()
  : '';

console.log('Token segments:', token.split('.').length);
console.log('Token length:', token.length);
console.log('Token segments:', token2.split('.').length);
console.log('Token length:', token2.length);
   try{
    const payload = await this.jwtService.verifyAsync(token)  
request.user = payload


    
return true;  
}catch (error){
      console.error('JWT error:', error);
    throw new UnauthorizedException('invalid or expired token')
}
 }
}
