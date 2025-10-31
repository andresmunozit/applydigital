import {
    Controller,
    Post,
    Body,
    BadRequestException,
} from '@nestjs/common';
import { AuthService } from './auth.service';
import { CreateUserDto } from './dto/create-user.dto';
import { LoginDto } from './dto/login.dto';
import * as bcrypt from 'bcrypt';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './user.entity';

@Controller('api/auth')
export class AuthController {
    constructor(
        private readonly authService: AuthService,
        @InjectRepository(User) private readonly userRepo: Repository<User>,
    ) { }

    @Post('signup')
    async signup(@Body() dto: CreateUserDto) {
        const existing = await this.userRepo.findOne({ where: { email: dto.email } });
        if (existing) throw new BadRequestException('Email already registered');

        const passwordHash = await bcrypt.hash(dto.password, 12);
        const user = this.userRepo.create({ email: dto.email, passwordHash });
        await this.userRepo.save(user);

        return { message: 'User registered successfully', email: user.email };
    }

    @Post('login')
    async login(@Body() dto: LoginDto) {
        const token = await this.authService.validateAndSign(dto.email, dto.password);
        return { access_token: token };
    }
}
