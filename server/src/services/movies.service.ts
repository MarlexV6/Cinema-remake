import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { MoviesClass } from '../classes/movies.class';
import { CreateMovieDto } from '../dto/create-movie-dto';
import { NotFoundException } from '@nestjs/common';

@Injectable()
export class MovieService {
    constructor(
        @InjectRepository(MoviesClass)
        private usersRepository: Repository<MoviesClass>,
    ) {}


    findAll(): Promise<MoviesClass[]> {
        return this.usersRepository.find();
    }

    findOne(id: number): Promise<MoviesClass | null> {
        return this.usersRepository.findOneBy({ id });
    }

    async remove(id: number): Promise<void> {
    await this.usersRepository.delete(id);
    }

    createMovie(dto: CreateMovieDto): Promise<MoviesClass> {
        return this.usersRepository.save(dto);
    }


    async editMovie(id: number, dto: CreateMovieDto): Promise<MoviesClass> {
        const movie = await this.usersRepository.preload({
            id: id,
            ...dto,
        });

        if (!movie) {
            throw new NotFoundException(`Movie #${id} not found`);
        }

        return this.usersRepository.save(movie)
    }

    async findByTag(tags: string[]) : Promise<MoviesClass[]> {

        if(!tags || tags.length == 0)
            return this.usersRepository.find()

        return this.usersRepository
        .createQueryBuilder('movie')
        .where('movie.tags @> :tags', {tags})
        .getMany()
    }
}





//postgresql://Travel_test:1234@postgres-db:5432/travel_planner