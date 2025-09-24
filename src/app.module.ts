import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { TasksModule } from './tasks/tasks.module';
import { UsersModule } from './users/users.module';
import { AuthModule } from './auth/auth.module';
import dataSource from './typeorm.config';

@Module({
  imports: [
    TypeOrmModule.forRoot(dataSource as any),
    TasksModule,
    UsersModule,
    AuthModule,
  ],
})
export class AppModule {}
