// import { Controller } from '@nestjs/common';

// @Controller('todos')
// export class TodosController {}
import { Controller, Get, Post, Put, Delete, Param, Body } from '@nestjs/common';
import { TodosService } from './todos.service';

@Controller('todos')
export class TodosController {
  constructor(private readonly todosService: TodosService) {}

  @Get()
  findAll() {
    return this.todosService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.todosService.findOne(Number(id));
  }

  @Post()
  create(@Body() body: { title: string; status: string }) {
    return this.todosService.create(body.title, body.status);
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() body: { title?: string; status?: string }) {
    return this.todosService.update(Number(id), body.title, body.status);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.todosService.remove(Number(id));
  }
}