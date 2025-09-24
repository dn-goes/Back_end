import { Controller, Get, Post, Put, Delete, Param, Body, UseGuards, Query, DefaultValuePipe, ParseIntPipe } from '@nestjs/common';
import { TasksService } from './tasks.service';
import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskDto } from './dto/update-task.dto';
import { AuthGuard } from '@nestjs/passport';
import { GetUser } from '../auth/get-user.decorator';
import type { UserPayload } from '../auth/interfaces/user-payload.interface';
import { Roles } from '../auth/roles.decorator';
import { Role } from '../common/enums/role.enum';
import { RolesGuard } from '../auth/guards/roles.guard';

@Controller('tasks')
@UseGuards(AuthGuard('jwt'))
export class TasksController {
  constructor(private readonly tasksService: TasksService) {}

  @Post()
  async create(@Body() dto: CreateTaskDto, @GetUser() user: any) {
    return this.tasksService.create(dto, user.userId);
  }

  @Get()
  async findAll(@GetUser() user: any, @Query('page', new DefaultValuePipe(1), ParseIntPipe) page: number, @Query('limit', new DefaultValuePipe(10), ParseIntPipe) limit: number) {
    return this.tasksService.findAll(user.userId, page, limit);
  }

  @Get('all')
  @Roles(Role.Admin)
  @UseGuards(RolesGuard)
  async findAllAdmin(@Query('page', new DefaultValuePipe(1), ParseIntPipe) page: number, @Query('limit', new DefaultValuePipe(20), ParseIntPipe) limit: number) {
    return this.tasksService.findAllAdmin(page, limit);
  }

  @Get(':id')
  async findOne(@Param('id', ParseIntPipe) id: number, @GetUser() user: any) {
    return this.tasksService.findOne(id, user.userId);
  }

  @Put(':id')
  async update(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateTaskDto, @GetUser() user: any) {
    return this.tasksService.update(id, dto, user.userId);
  }

  @Delete(':id')
  async remove(@Param('id', ParseIntPipe) id: number, @GetUser() user: any) {
    return this.tasksService.remove(id, user.userId);
  }
}
