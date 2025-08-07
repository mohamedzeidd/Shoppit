import {
  BadRequestException,
  NotFoundException,
  Injectable,
} from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { UserEntity } from './entities/user.entity';
import { Repository } from 'typeorm';
import { UserSignUpDto } from './dto/user-signup.dto';
import { hash, compare } from 'bcrypt';
import { UserSignInDto } from './dto/user-signin.dto';
import { sign } from 'jsonwebtoken';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(UserEntity)
    private usersRepository: Repository<UserEntity>,
  ) {}

  async signup(UserSignUpDto: UserSignUpDto): Promise<UserEntity> {
    const existedEmail = await this.findUserByEmail(UserSignUpDto.email);
    if (existedEmail) throw new BadRequestException('Email is not available.');
    UserSignUpDto.password = await hash(UserSignUpDto.password, 10);
    let user = this.usersRepository.create(UserSignUpDto);
    user = await this.usersRepository.save(user);
    const { password, ...safeUser } = user;
    return safeUser as UserEntity;
  }

  async signin(userSignInDto: UserSignInDto): Promise<UserEntity> {
    const user = await this.usersRepository
      .createQueryBuilder('users')
      .addSelect('users.password')
      .where('users.email=:email', { email: userSignInDto.email })
      .getOne();

    if (!user) throw new BadRequestException('Email Not Found');
    const matchPassword = await compare(userSignInDto.password, user.password);
    if (!matchPassword) throw new BadRequestException('Wrong Password');
    return user;
  }

  create(createUserDto: CreateUserDto) {
    return 'This action adds a new user';
  }

  async findAll(): Promise<UserEntity[]> {
    return await this.usersRepository.find();
  }

  async findOne(id: number): Promise<UserEntity> {
    const user = await this.usersRepository.findOneBy({ id });
    if (!user) throw new NotFoundException('User Not Found');
    return user;
  }

  update(id: number, updateUserDto: UpdateUserDto) {
    return `This action updates a #${id} user`;
  }

  remove(id: number) {
    return `This action removes a #${id} user`;
  }

  async findUserByEmail(email: string) {
    return this.usersRepository.findOneBy({ email });
  }

  async accessToken(user: UserEntity): Promise<string> {
    const secret_key = process.env.JWT_SECRET_KEY;
    const expires_in = process.env.JWT_EXIRES_IN;

    if (!secret_key)
      throw new Error('JWT secret key is not defined in environment variables');

    return sign({ id: user.id, email: user.email }, secret_key, {
      expiresIn: '90d',
    });
  }
}
