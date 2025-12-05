import { Controller, Get, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from './auth/jwt-auth.guard';
import { Roles } from './auth/roles.decorator';
import { RolesGuard } from './auth/roles.guard';



@Controller()
export class AppController {
  @Get('public')
  getPublic() {
    return { message: 'This is a public route' };
  }

  @UseGuards(JwtAuthGuard)
  @Get('protected')
  getProtected() {
    return { message: 'This is a protected route' };
  }

    // ADICIONAMOS AS ROTAS A SEGUIR

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('ADMIN')
  @Get('admin')
  getAdmin() {
    return { message: 'This is an admin route' };
  }

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('CLIENT')
  @Get('client')
  getClient() {
    return { message: 'This is a client route' };
  }
  
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('CLIENT', 'ADMIN')
  @Get('both')
  getBoth() {
    return { message: 'This is a client OR admin route' };
  }
}

