import { Controller, Post, Body, Get, Param, Patch, Delete } from '@nestjs/common';
import { UsersService } from './users.service';
import { CreateUserDTO } from './dto/create-user.dto';
import { UpdateUserDTO } from './dto/update-user.dto';
import { AuthService } from '../auth/auth.service';

@Controller('users')
export class UsersController {

    constructor(
        private userService: UsersService,
        private authService: AuthService
    ){}

    @Post('/signup')
    async register(@Body() body: CreateUserDTO){
        return this.authService.signup(body.name, body.email, body.password)
    }

    @Get('/:id')
    async getById(@Param('id') id: string){
        return this.userService.getById(id)
    }

    @Patch('/:id')
    async update(@Param('id') id: string, @Body() body: UpdateUserDTO ){
        return this.userService.update(id, body)
    }
    
    @Delete('/:id')
    async delete(@Param('id') id: string){
        return this.userService.delete(id)
    }
}
