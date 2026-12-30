import { BadRequestException, Injectable, InternalServerErrorException, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Project } from './entities/project.entity';
import { UsersService } from '../users/users.service';

@Injectable()
export class ProjectsService {

    constructor(
        @InjectRepository(Project)
        private repo: Repository<Project>,
        private userService: UsersService
    ) { }

    async create(name: string, creation_date: string, userId: string) {
        const user = await this.userService.getById(userId)

        if (!user) {
            throw new BadRequestException("Usuario invalido ou nao existente")
        }

        const project = await this.repo.create({ name, creation_date, userId })

        try {
            await this.repo.save(project)
            return `Projeto com nome: ${name} criado com sucesso`
        } catch {
            throw new InternalServerErrorException('Algo deu errado, confira os campos e tente novamente')
        }
    }

    async getById( id: string){
        const project = await this.repo.findOne({
            where:{id}
        })

        if(!project){
            throw new NotFoundException("Projeto nao encontrado")
        }

        return project

    }


    async delete( id:string){
        const project = await this.getById(id)
        return await this.repo.delete(project)
    }


}
