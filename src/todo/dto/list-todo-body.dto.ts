import { IsEnum, IsOptional, IsString } from 'class-validator';

import { TodoStatus } from '@/todo/entities/todo.entity';

export class ListTodoBodyDto {
  @IsString({ message: 'title必须是字符串' })
  @IsOptional()
  title?: string;

  @IsEnum(TodoStatus, { message: 'status必须是有效的枚举值' })
  @IsOptional()
  status?: TodoStatus;

  @IsString({ message: 'updateTime必须是字符串' })
  @IsOptional()
  updateTime?: string;
}
