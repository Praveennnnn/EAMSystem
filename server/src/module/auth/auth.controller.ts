import { Body, Controller, Post, UseInterceptors } from '@nestjs/common';
import { AuthService } from './auth.service';
import { AuthInterceptor } from '../user/Interceptor/auth.interceptor';
import { UserService } from '../user/user.service';

@Controller('auth')
export class AuthController {

  constructor(
    private readonly authService: AuthService,
    private readonly userService: UserService,
  ) {}

  @Post('login')
  async login(@Body() postData:object){    
    console.log(postData);
    
   return await this.authService.login(postData)
  }

  @Post('registerCompany')
  async regCompany(@Body() postData:any){
    console.log(postData,'post');
   const [id]=await this.userService.createUser({userName:postData.adminName,firstName:postData.adminName,password:postData.password,confirmPass:postData.confirmPassword})
    return await this.authService.regCompany(postData,id)
    
  }

}