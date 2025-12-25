import { Injectable, InternalServerErrorException  } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Todo } from './todo.entity';
@Injectable()
export class TodoService {
    constructor (@InjectRepository (Todo) private todoRepository:Repository<Todo>,
    ){}
    async getAllTodo(){
      return  await this.todoRepository.find();
    }

    async getOneTodo(id:number){
        return await this.todoRepository.findOneBy({id})
    }

    async addTask(title:string, description:string){
        const newTask=this.todoRepository.create({
            title,
            description,
        })
         try {
      return await this.todoRepository.save(newTask);
    } catch (err) {
      throw new InternalServerErrorException("Your Task was not saved");
    }
    }

    async updateTask(id:number, title:string, description:string){
        return await this.todoRepository.update(id,{
            title,
            description,
        });
    }

    async deleteTask(id:number){
        await this.todoRepository.delete(id);
    }
}
