import { IsEnum, IsNotEmpty } from 'class-validator';

import { TodoStatus } from '@/todo/entities/todo.entity';

export class UpdateTodoStatusDto {
  /** 状态：PENDING、ACTIVE 或 DONE */
  @IsEnum(TodoStatus, { message: '状态必须是 PENDING、ACTIVE 或 DONE' })
  @IsNotEmpty({ message: '状态不能为空' })
  status!: TodoStatus;
}
