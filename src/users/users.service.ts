import { BadRequestException, Injectable, InternalServerErrorException, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './entities/user.entity';


@Injectable()
export class UsersService {

    constructor(
        @InjectRepository(User)
        private repo: Repository<User>
    ) { }

    //create a user
    async register(name: string, email: string, password: string) {
        const user = await this.repo.create({ name, email, password })

        try {
            await this.repo.save(user)
            return `Usuario ${name} com email ${email} criado com sucesso`
        } catch {
            throw new InternalServerErrorException("Nao foi possivel criar o usuario")
        }

    }

    //find a user with id
    async getById(id: string) {
        const user = await this.repo.findOne({ where: { id } })
        if (!user) {
            throw new NotFoundException('Usuario Nao Encontrado')
        }

        return user

    }

    async getByEmail( email: string){
        const user = await this.repo.find({where:{email}})
        if(!user){
            throw new NotFoundException("Email nao existe")
        }

        return user
    }

    //update a user with id and body object
    async update(id: string, attrs: Partial<User>) {
        const user = await this.getById(id)
        Object.assign(user, attrs)

        try {
            return await this.repo.save(user)
        } catch {
            throw new InternalServerErrorException("Nao foi atualizar criar o usuario")
        }

    }

    //delete a user with id
    async delete(id: string) {
        const user = await this.getById(id)

        try {
            this.repo.delete(user)
            return `Usuario com id: ${id} foi deletado`
        } catch {
            throw new InternalServerErrorException("Nao foi deletar o usuario")
        }
    }

}
