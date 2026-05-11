import { Injectable } from '@nestjs/common';
import { of } from 'rxjs';

import { PaginationDto } from '@/common/dto/pagination.dto';
import { toList } from '@/common/utils/pagination.util';
import { CreateTodoDto } from '@/todo/dto/create-todo.dto';
import { ListTodoBodyDto } from '@/todo/dto/list-todo-body.dto';
import { UpdateTodoStatusDto } from '@/todo/dto/update-todo-status.dto';
import { UpdateTodoDto } from '@/todo/dto/update-todo.dto';
import { TodoStatus } from '@/todo/entities/todo.entity';

@Injectable()
export class TodoService {
  create(createTodoDto: CreateTodoDto) {
    return `This action adds new todo: ${JSON.stringify(createTodoDto)}`;
  }

  update(id: number, updateTodoDto: UpdateTodoDto) {
    return `This action updates a #${id} todo with ${JSON.stringify(updateTodoDto)}`;
  }

  delete(id: number) {
    return `This action deletes a #${id} todo`;
  }

  updateStatus(id: number, updateTodoStatusDto: UpdateTodoStatusDto) {
    return `This action updates status of #${id} todo to ${updateTodoStatusDto.status}`;
  }

  list(params: PaginationDto & Partial<ListTodoBodyDto>) {
    const { pageNum = 1, pageSize = 10 } = params;
    const total = 100;
    const list = Array.from({ length: pageSize }, (_, i) => ({
      id: (pageNum - 1) * pageSize + i,
      title: `title${i}`,
      description: `description${i}`,
      status: i % 2 ? TodoStatus.ACTIVE : TodoStatus.PENDING,
      createTime: new Date(),
      updateTime: new Date(),
    }));

    return of(toList(list, total));
  }
}
