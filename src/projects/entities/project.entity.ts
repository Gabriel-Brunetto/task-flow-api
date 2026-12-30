import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm'

@Entity()
export class Project{

    @PrimaryGeneratedColumn('uuid')
    id: string

    @Column()
    name: string

    @Column()
    creation_date: string

    @Column()
    userId: string

}