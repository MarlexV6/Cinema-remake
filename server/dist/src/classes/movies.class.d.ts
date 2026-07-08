import { IMovie } from "../interfaces/movie.int";
export declare class MoviesClass implements IMovie {
    id: number;
    age: number;
    image: string;
    name: string;
    tags: string[];
    description: string;
    duration: string;
    dates: string[];
    cinema: string[];
    trailer: string;
    constructor(id: number, age: number, name: string, image: string, tags: string[], description: string, duration: string, dates: string[], cinema: string[], trailer: string);
}
