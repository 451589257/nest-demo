import { Injectable } from '@nestjs/common';
import { of } from 'rxjs';

import { PaginationDto } from '@/common/dto/pagination.dto';
import { CreateTodoDto } from '@/todo/dto/create-todo.dto';
import { ListTodoBodyDto } from '@/todo/dto/list-todo-body.dto';
import { UpdateTodoStatusDto } from '@/todo/dto/update-todo-status.dto';
import { UpdateTodoDto } from '@/todo/dto/update-todo.dto';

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
    return of(
      Array.from({ length: params.pageSize }, (_, i) => ({
        id: i,
        title: `title${i}`,
        description: `description${i}`,
        status: i % 2 ? 'active' : 'inactive',
      })),
    );
  }
}
