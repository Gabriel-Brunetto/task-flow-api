import { IsString } from 'class-validator'

export class CreateProjectDTO{

    @IsString()
    name: string

    @IsString()
    creation_date: string

    @IsString()
    userId: string

}