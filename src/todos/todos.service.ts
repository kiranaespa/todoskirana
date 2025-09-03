// import { Injectable } from '@nestjs/common';

// @Injectable()
// export class TodosService {}
import { Injectable, NotFoundException } from '@nestjs/common';
import { Todo } from './todo.entity';

@Injectable()
export class TodosService {
  private todos: Todo[] = [
    { id: 1, title: 'Belajar NestJS', status: 'pending' },
    { id: 2, title: 'Buat API Todo', status: 'done' },
  ];

  findAll(): Todo[] {
    return this.todos;
  }

  findOne(id: number): Todo {
    const todo = this.todos.find((t) => t.id === id);
    if (!todo) {
      throw new NotFoundException('Todo tidak ditemukan');
    }
    return todo;
  }

  create(title: string, status: string): Todo {
    const newTodo: Todo = {
      id: this.todos.length + 1,
      title,
      status,
    };
    this.todos.push(newTodo);
    return newTodo;
  }

  update(id: number, title?: string, status?: string): Todo {
    const todo = this.findOne(id);
    if (title) todo.title = title;
    if (status) todo.status = status;
    return todo;
  }

  remove(id: number): { message: string } {
    const index = this.todos.findIndex((t) => t.id === id);
    if (index === -1) {
      throw new NotFoundException('Todo tidak ditemukan');
    }
    this.todos.splice(index, 1);
    return { message: 'Todo berhasil dihapus' };
  }
}