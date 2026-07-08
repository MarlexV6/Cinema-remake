import { Get, Post, Put, Delete, Controller, Body, Param, ParseIntPipe } from "@nestjs/common"
import { MoviesClass } from "../classes/movies.class";
import { MovieService } from "../services/movies.service";
import { CreateMovieDto } from "../dto/create-movie-dto";



@Controller('/movies')
export class MovieController {
    constructor(private readonly movieService: MovieService) {}

    @Get()
    findAll(): Promise<MoviesClass[]> {
        return this.movieService.findAll();
    }

    @Get(':id')
    findOne(@Param('id', ParseIntPipe) id: number): Promise<MoviesClass | null> {
        return this.movieService.findOne(id);
    }

    @Delete(':id')
    remove(@Param('id', ParseIntPipe) id: number): Promise<void> {
        return this.movieService.remove(id);
    }

    @Put(':id')
    editMovie(@Param('id', ParseIntPipe) id: number, @Body() dto: CreateMovieDto): Promise<MoviesClass> {
        return this.movieService.editMovie(id, dto);
    }

    @Post()
    createMovie(@Body() dto: CreateMovieDto): Promise<MoviesClass> {
        return this.movieService.createMovie(dto);
    }

    @Get('tags')
    findByTag(tags: string[]) : Promise<MoviesClass[]> {
        return this.movieService.findByTag(tags)
    }
}