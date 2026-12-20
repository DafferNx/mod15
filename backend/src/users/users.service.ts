import { ConflictException, Injectable, OnModuleInit } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { randomBytes, scrypt as scryptCb, timingSafeEqual } from 'crypto';
import { Repository } from 'typeorm';
import { promisify } from 'util';
import { User } from './user.entity';

const scrypt = promisify(scryptCb) as (pw: string, salt: string, len: number) => Promise<Buffer>;

@Injectable()
export class UsersService implements OnModuleInit {
  constructor(@InjectRepository(User) private readonly users: Repository<User>) {}

  /** Membuat akun demo (demo / demo123) jika belum ada. */
  async onModuleInit() {
    if (!(await this.users.existsBy({ username: 'demo' }))) {
      await this.create('demo', 'demo123');
    }
  }

  async create(username: string, password: string): Promise<User> {
    if (await this.users.existsBy({ username })) {
      throw new ConflictException('Username sudah dipakai');
    }
    const salt = randomBytes(16).toString('hex');
    const hash = (await scrypt(password, salt, 64)).toString('hex');
    return this.users.save(this.users.create({ username, passwordHash: `${salt}:${hash}` }));
  }

  async validate(username: string, password: string): Promise<User | null> {
    const user = await this.users.findOneBy({ username });
    if (!user) return null;
    const [salt, hash] = user.passwordHash.split(':');
    const candidate = await scrypt(password, salt, 64);
    return timingSafeEqual(candidate, Buffer.from(hash, 'hex')) ? user : null;
  }
}
