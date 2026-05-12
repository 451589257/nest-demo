import { Module } from '@nestjs/common';

import { CustomParseIntPipe } from '@/common/pipes/parse-int.pipe';
import { TodoController } from '@/todo/todo.controller';
import { TodoService } from '@/todo/todo.service';

@Module({
  controllers: [TodoController],
  providers: [TodoService, CustomParseIntPipe],
})
export class TodoModule {}
