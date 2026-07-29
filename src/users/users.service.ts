import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { PrismaService } from 'src/prisma/prisma.service';

@Injectable()
export class UsersService {
  //criando o construtor do prisma, com o tipo prismaService
  constructor (private readonly prisma: PrismaService){}

  async create(createUserDto: CreateUserDto) {
    // 1 - primeiro verifica se esse user ja não existe no banco, ou faz um try catch
    const user = await this.prisma.user.findFirst({
      where: {email: createUserDto.email}
    });
    //se ele existir, da erro
    if(user){
      throw new HttpException('email ja cadastrado', HttpStatus.BAD_REQUEST);
    };
    //se não existor ele cria
    return await this.prisma.user.create({
      data: { ...createUserDto },
    });
  }

  async findAll() {
    return await this.prisma.user.findMany();
  }

  async findOne(id: number) {
    const user = await this.prisma.user.findFirst({
      where: {id},
    });
    if (!user) {
      throw new HttpException('Usuário não encontrado', HttpStatus.NOT_FOUND);
    };
    return user
  }

  async update(id: number, updateUserDto: UpdateUserDto) {
    const user = await this.prisma.user.findFirst({
      where: {id}
    });
    if (!user){
      throw new HttpException('Usuário não encontrado', HttpStatus.NOT_FOUND);
    }
    return await this.prisma.user.update({
      where: {id: id},
      data: { ...updateUserDto },
    });
  }

  async remove(id: number) {
    try {
      return await this.prisma.user.delete({
        where: {id}
      });
    } catch (error) {
      throw error
    }
  }
}
