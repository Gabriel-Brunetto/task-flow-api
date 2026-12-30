import { Controller, Post, Body } from '@nestjs/common';
import { ProjectsService } from './projects.service';
import { CreateProjectDTO } from './dto/create-project.dto';

@Controller('projects')
export class ProjectsController {

    constructor(
        private projectService: ProjectsService
    ){}

    @Post()
    async create(@Body() body: CreateProjectDTO){
        return this.projectService.create(body.name, body.creation_date, body.userId)
    }

}
