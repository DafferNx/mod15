import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateTaskDto } from './dto/create-task.dto';
import { Task } from './task.entity';

@Injectable()
export class TasksService {
  constructor(@InjectRepository(Task) private readonly tasks: Repository<Task>) {}

  findAll(userId: number): Promise<Task[]> {
    return this.tasks.find({ where: { userId }, order: { id: 'ASC' } });
  }

  create(userId: number, dto: CreateTaskDto): Promise<Task> {
    return this.tasks.save(
      this.tasks.create({
        userId,
        title: dto.title.trim(),
        description: dto.description?.trim() ?? '',
        priority: dto.priority,
      }),
    );
  }

  async toggle(userId: number, id: number): Promise<Task> {
    const task = await this.tasks.findOneBy({ id, userId });
    if (!task) throw new NotFoundException('Task tidak ditemukan');
    task.done = !task.done;
    return this.tasks.save(task);
  }

  async remove(userId: number, id: number): Promise<void> {
    const result = await this.tasks.delete({ id, userId });
    if (!result.affected) throw new NotFoundException('Task tidak ditemukan');
  }
}
