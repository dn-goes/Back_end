import { Injectable, NotFoundException, ForbiddenException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { TaskEntity, TaskStatus } from './entities/task.entity';
import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskDto } from './dto/update-task.dto';

@Injectable()
export class TasksService {
  constructor(@InjectRepository(TaskEntity) private repo: Repository<TaskEntity>) {}

  async create(dto: CreateTaskDto, userId: number): Promise<TaskEntity> {
    const newTask = this.repo.create({ ...dto, user: { id: userId } as any });
    return this.repo.save(newTask);
  }

  async findAll(userId: number, page = 1, limit = 10) {
    const skip = (page - 1) * limit;
    const [data, total] = await this.repo.findAndCount({ where: { user: { id: userId } }, relations: ['user'], skip, take: limit, order: { createdAt: 'DESC' } });
    return { data, total, page, limit, totalPages: Math.ceil(total / limit) };
  }

  async findOne(id: number, userId: number): Promise<TaskEntity> {
    const task = await this.repo.findOne({ where: { id, user: { id: userId } }, relations: ['user'] });
    if (!task) throw new NotFoundException('Task not found');
    return task;
  }

  async update(id: number, dto: UpdateTaskDto, userId: number): Promise<TaskEntity> {
    const task = await this.findOne(id, userId);
    Object.assign(task, dto);
    return this.repo.save(task);
  }

  async remove(id: number, userId: number): Promise<void> {
    const task = await this.findOne(id, userId);
    await this.repo.remove(task);
  }

  async findAllAdmin(page = 1, limit = 20) {
    const skip = (page - 1) * limit;
    const [data, total] = await this.repo.findAndCount({ relations: ['user'], skip, take: limit, order: { createdAt: 'DESC' } });
    return { data, total, page, limit, totalPages: Math.ceil(total / limit) };
  }
}
