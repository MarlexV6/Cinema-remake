import { Repository } from 'typeorm';
import { MoviesClass } from '../classes/movies.class';
import { CreateMovieDto } from '../dto/create-movie-dto';
export declare class MovieService {
    private usersRepository;
    constructor(usersRepository: Repository<MoviesClass>);
    findAll(): Promise<MoviesClass[]>;
    findOne(id: number): Promise<MoviesClass | null>;
    remove(id: number): Promise<void>;
    createMovie(dto: CreateMovieDto): Promise<MoviesClass>;
    editMovie(id: number, dto: CreateMovieDto): Promise<MoviesClass>;
    findByTag(tags: string[]): Promise<MoviesClass[]>;
}
