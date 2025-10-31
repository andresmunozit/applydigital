import { Injectable, UnauthorizedException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { User } from './user.entity';

@Injectable()
export class AuthService {
    constructor(
        @InjectRepository(User) private readonly userRepo: Repository<User>,
        private readonly jwt: JwtService,
    ) { }

    async validateAndSign(email: string, password: string): Promise<string> {
        const user = await this.userRepo.findOne({
            where: { email },
            select: ['id', 'email', 'passwordHash'],
        });

        if (!user) {
            throw new UnauthorizedException('Invalid credentials');
        }

        const ok = await bcrypt.compare(password, user.passwordHash);
        if (!ok) {
            throw new UnauthorizedException('Invalid credentials');
        }

        return this.signAccessToken(user.id, user.email);
    }

    signAccessToken(userId: number, email: string): string {
        return this.jwt.sign({ sub: userId, email });
    }
}
