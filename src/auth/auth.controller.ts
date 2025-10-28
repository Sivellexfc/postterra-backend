import { Body, Controller, Post } from '@nestjs/common';
import { AuthService } from './auth.service';
import { UsersService } from '../users/users.service';
import {LoginUserDto} from "./dto/login-user.dto";

@Controller('/api/v1/auth')
export class AuthController {
    constructor(
        private authService: AuthService,
        private usersService: UsersService,
    ) {}

    @Post('register')
    async register(@Body() body: any) {
        const user = await this.usersService.create({
            ...body,
            password: body.password,
        });
        return user;
    }

    @Post('login')
    async login(@Body() loginUserDto: LoginUserDto) {
        const user = await this.authService.validateUser(
            loginUserDto.email,
            loginUserDto.password,
        );
        console.log(user);
        return this.authService.login(user);
    }
}
