import { Body, Controller, Delete, Get, Param, Post, Put } from '@nestjs/common';
import { TodoService } from './todo.service';
import { title } from 'process';

@Controller('todo')
export class TodoController {
    constructor (private readonly todoService:TodoService){}
    @Get()
    getAllTodo(){
        return this.todoService.getAllTodo();
    }

    @Get(":id")
    getOneTodo(@Param("id") id:number){
        return this.todoService.getOneTodo(id);
    }

    @Post()
    addTask(
        @Body("title") title:string,
        @Body ("description") description:string,
    ){
        return this.todoService.addTask(title, description);
    }

    @Put(":id")
    updateTask(@Param("id") id:number,
    @Body("title") title:string,
    @Body("description") description:string,
){
    return this.todoService.updateTask(id, title, description)
}

@Delete(":id")
deleteById(@Param("id") id:number){
    return this.todoService.deleteTask(id);
}
}
