import { Body, Controller, HttpCode, Post, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { UsersService } from '../users/users.service';
import { CredentialsDto } from './dto/credentials.dto';

@Controller('auth')
export class AuthController {
  constructor(
    private readonly users: UsersService,
    private readonly jwt: JwtService,
  ) {}

  @Post('register')
  async register(@Body() dto: CredentialsDto) {
    const user = await this.users.create(dto.username, dto.password);
    return { id: user.id, username: user.username };
  }

  @Post('login')
  @HttpCode(200)
  async login(@Body() dto: CredentialsDto) {
    const user = await this.users.validate(dto.username, dto.password);
    if (!user) throw new UnauthorizedException('Username atau password salah');
    const access_token = await this.jwt.signAsync({ sub: user.id, username: user.username });
    return { access_token, username: user.username };
  }
}
