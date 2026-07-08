import { IMovie } from "../interfaces/movie.int";
import { Entity, Column, PrimaryGeneratedColumn, Unique } from "typeorm";



@Entity()
export class MoviesClass implements IMovie{
    @PrimaryGeneratedColumn()
    public id: number;

    @Column()
    public age: number;
    @Column()
    public image: string
    @Column()
    public name: string
    @Column('simple-array')
    public tags: string[]
    @Column()
    public description: string
    @Column()
    public duration: string
    @Column('simple-array')
    public dates: string[]
    @Column('simple-array')
    public cinema: string[]
    @Column()
    public trailer: string


    constructor(id: number, age:number, name: string, image:string, tags: string[], description: string, 
        duration: string, dates: string[], cinema: string[], trailer: string) {
            this.id=id
            this.age=age
            this.image=image
            this.name=name
            this.tags=tags
            this.description=description
            this.duration=duration
            this.dates=dates
            this.cinema=cinema
            this.trailer=trailer
        }
}