import { Body, Controller, Delete, Get, HttpCode, Param, ParseIntPipe, Patch, Post, Req, UseGuards } from '@nestjs/common';
import type { Request } from 'express';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import type { JwtUser } from '../auth/jwt.strategy';
import { CreateTaskDto } from './dto/create-task.dto';
import { TasksService } from './tasks.service';

type AuthRequest = Request & { user: JwtUser };

@Controller('tasks')
@UseGuards(JwtAuthGuard)
export class TasksController {
  constructor(private readonly tasks: TasksService) {}

  @Get()
  findAll(@Req() req: AuthRequest) {
    return this.tasks.findAll(req.user.userId);
  }

  @Post()
  create(@Req() req: AuthRequest, @Body() dto: CreateTaskDto) {
    return this.tasks.create(req.user.userId, dto);
  }

  @Patch(':id/toggle')
  toggle(@Req() req: AuthRequest, @Param('id', ParseIntPipe) id: number) {
    return this.tasks.toggle(req.user.userId, id);
  }

  @Delete(':id')
  @HttpCode(204)
  async remove(@Req() req: AuthRequest, @Param('id', ParseIntPipe) id: number) {
    await this.tasks.remove(req.user.userId, id);
  }
}
