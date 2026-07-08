import { OnModuleInit } from '@nestjs/common';
import { Repository } from 'typeorm';
import { MoviesClass } from '../classes/movies.class';
export declare class MoviesSeedService implements OnModuleInit {
    private moviesRepository;
    constructor(moviesRepository: Repository<MoviesClass>);
    onModuleInit(): Promise<void>;
}
