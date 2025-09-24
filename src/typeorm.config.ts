import { DataSourceOptions } from 'typeorm';
import { TaskEntity } from './tasks/entities/task.entity';
import { UserEntity } from './users/entities/user.entity';

const dataSourceOptions: DataSourceOptions = {
  type: 'mysql',
  host: 'localhost',
  port: 3306,
  username: 'root',
  password: '1234',
  database: 'todo_db',
  entities: [TaskEntity, UserEntity],
  migrations: [__dirname + '/migrations/*{.ts,.js}'],
  synchronize: false
};

export default dataSourceOptions;
