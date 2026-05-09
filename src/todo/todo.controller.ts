import { Body, Controller, Param, Post, Query } from '@nestjs/common';

import { PaginationDto } from '@/common/dto/pagination.dto';
import { CreateTodoDto } from '@/todo/dto/create-todo.dto';
import { ListTodoBodyDto } from '@/todo/dto/list-todo-body.dto';
import { UpdateTodoStatusDto } from '@/todo/dto/update-todo-status.dto';
import { UpdateTodoDto } from '@/todo/dto/update-todo.dto';
import { TodoService } from '@/todo/todo.service';

@Controller('todo')
export class TodoController {
  constructor(private readonly todoService: TodoService) {}

  @Post('create')
  create(@Body() createTodoDto: CreateTodoDto) {
    return this.todoService.create(createTodoDto);
  }

  @Post('update/:id')
  update(@Param('id') id: string, @Body() updateTodoDto: UpdateTodoDto) {
    return this.todoService.update(+id, updateTodoDto);
  }

  @Post('delete/:id')
  delete(@Param('id') id: string) {
    return this.todoService.delete(+id);
  }

  @Post('updateStatus/:id')
  updateStatus(
    @Param('id') id: string,
    @Body() updateTodoStatusDto: UpdateTodoStatusDto,
  ) {
    return this.todoService.updateStatus(+id, updateTodoStatusDto);
  }

  @Post('list')
  list(@Query() query: PaginationDto, @Body() body: ListTodoBodyDto) {
    return this.todoService.list({ ...query, ...body });
  }
}
