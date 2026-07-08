import { IMovie } from "../interfaces/movie.int";
import { Entity, Column, PrimaryGeneratedColumn, Unique } from "typeorm";

import { IsEmail, IsNotEmpty, IsString, MinLength } from 'class-validator';


export class CreateMovieDto {


    @IsNotEmpty()
     age: number;
    

    @IsNotEmpty()
     image: string

     @IsNotEmpty()
     name: string
    

     @IsNotEmpty()
     tags: string[]
    

     @IsNotEmpty()
     description: string
    

     @IsNotEmpty()
     duration: string
    

     @IsNotEmpty()
     dates: string[]
    

     @IsNotEmpty()
     cinema: string[]
    

     @IsNotEmpty()
     trailer: string


    constructor(age:number, name: string, image:string, tags: string[], description: string, 
        duration: string, dates: string[], cinema: string[], trailer: string) {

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