import { MoviesClass } from "../classes/movies.class";
import { MovieService } from "../services/movies.service";
import { CreateMovieDto } from "../dto/create-movie-dto";
export declare class MovieController {
    private readonly movieService;
    constructor(movieService: MovieService);
    findAll(): Promise<MoviesClass[]>;
    findOne(id: number): Promise<MoviesClass | null>;
    remove(id: number): Promise<void>;
    editMovie(id: number, dto: CreateMovieDto): Promise<MoviesClass>;
    createMovie(dto: CreateMovieDto): Promise<MoviesClass>;
    findByTag(tags: string[]): Promise<MoviesClass[]>;
}
