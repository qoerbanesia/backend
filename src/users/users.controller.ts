import { Controller, Get, Post, Put, Delete, Body, Param, UseGuards, ParseIntPipe } from '@nestjs/common';
import { UsersService } from './users.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { User } from './user.entity';
import type { UserRole } from './user.entity';
import * as bcrypt from 'bcrypt';

interface CreateUserDto {
  fullName: string;
  email: string;
  password: string;
  phone?: string;
  role?: UserRole;
}

interface UpdateUserDto {
  fullName?: string;
  email?: string;
  phone?: string;
  role?: UserRole;
  isActive?: boolean;
}

@Controller('users')
@UseGuards(JwtAuthGuard)
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Get()
  async findAll() {
    const users = await this.usersService.findAll();
    return { users };
  }

  @Get(':id')
  async findOne(@Param('id', ParseIntPipe) id: number) {
    const user = await this.usersService.findById(id);
    if (!user) {
      return { message: 'User tidak ditemukan' };
    }
    const { password, ...result } = user;
    return result;
  }

  @Post()
  async create(@Body() createUserDto: CreateUserDto) {
    const hashedPassword = await bcrypt.hash(createUserDto.password, 10);
    const user = await this.usersService.create({
      ...createUserDto,
      password: hashedPassword,
      role: createUserDto.role || 'mitra',
    });
    const { password, ...result } = user;
    return { message: 'User berhasil dibuat', user: result };
  }

  @Put(':id')
  async update(@Param('id', ParseIntPipe) id: number, @Body() updateUserDto: UpdateUserDto) {
    const user = await this.usersService.update(id, updateUserDto);
    if (!user) {
      return { message: 'User tidak ditemukan' };
    }
    const { password, ...result } = user;
    return { message: 'User berhasil diupdate', user: result };
  }

  @Put(':id/role')
  async updateRole(@Param('id', ParseIntPipe) id: number, @Body('role') role: UserRole) {
    const user = await this.usersService.updateRole(id, role);
    if (!user) {
      return { message: 'User tidak ditemukan' };
    }
    const { password, ...result } = user;
    return { message: 'Role berhasil diupdate', user: result };
  }

  @Put(':id/toggle-active')
  async toggleActive(@Param('id', ParseIntPipe) id: number, @Body('isActive') isActive: boolean) {
    const user = await this.usersService.toggleActive(id, isActive);
    if (!user) {
      return { message: 'User tidak ditemukan' };
    }
    const { password, ...result } = user;
    return { message: 'Status berhasil diupdate', user: result };
  }

  @Delete(':id')
  async delete(@Param('id', ParseIntPipe) id: number) {
    await this.usersService.delete(id);
    return { message: 'User berhasil dihapus' };
  }
}
