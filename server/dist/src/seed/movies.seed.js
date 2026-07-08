"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.MoviesSeedService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const movies_class_1 = require("../classes/movies.class");
const SEED_MOVIES = [
    {
        name: 'Дюна: Часть вторая',
        image: 'https://placehold.co/300x450/1a1a2e/eaeaea?text=Dune+2',
        age: 12,
        tags: ['Фантастика', 'Драма'],
        description: 'Пол Атрейдес объединяется с фрименами, чтобы отомстить за гибель отца и предотвратить ужасное будущее.',
        duration: '2ч 46м',
        dates: ['10.05 18:00', '11.05 20:00', '12.05 19:00'],
        cinema: ['Кинотеатр №1', 'Кинотеатр №1', 'Кинотеатр №2'],
        trailer: 'https://www.youtube.com/embed/wo4g7lC05TI',
    },
    {
        name: 'Кунг-фу панда 4',
        image: 'https://placehold.co/300x450/2d1b00/f5c518?text=Kung+Fu+Panda+4',
        age: 6,
        tags: ['Комедия', 'Анимация'],
        description: 'По должен найти и обучить нового Драконьего воина, пока злодейка Хамелеон угрожает всем мастерам кунг-фу.',
        duration: '1ч 34м',
        dates: ['10.05 14:00', '11.05 16:30'],
        cinema: ['Кинотеатр №1', 'Кинотеатр №2'],
        trailer: 'https://www.youtube.com/embed/_inKs4eeHiI',
    },
    {
        name: 'Мастер и Маргарита',
        image: 'https://placehold.co/300x450/3d0c02/e8dcc8?text=Master+and+Margarita',
        age: 16,
        tags: ['Драма', 'Фэнтези'],
        description: 'Экранизация культового романа Булгакова о любви, магии и Москве 1930-х годов.',
        duration: '2ч 40м',
        dates: ['10.05 20:30', '13.05 18:00'],
        cinema: ['Кинотеатр №2', 'Кинотеатр №2'],
        trailer: 'https://www.youtube.com/embed/Gd9kNF3QknQ',
    },
    {
        name: 'Годзилла и Конг: Новая империя',
        image: 'https://placehold.co/300x450/0b3d2e/a8e6cf?text=Godzilla+x+Kong',
        age: 12,
        tags: ['Боевик', 'Фантастика'],
        description: 'Годзилла и Конг сталкиваются с гигантской угрозой, скрытой в недрах Земли.',
        duration: '1ч 55м',
        dates: ['11.05 18:00', '12.05 21:00'],
        cinema: ['Кинотеатр №1', 'Кинотеатр №1'],
        trailer: 'https://www.youtube.com/embed/lV1OO74WeAE',
    },
];
let MoviesSeedService = class MoviesSeedService {
    moviesRepository;
    constructor(moviesRepository) {
        this.moviesRepository = moviesRepository;
    }
    async onModuleInit() {
        const count = await this.moviesRepository.count();
        if (count > 0)
            return;
        await this.moviesRepository.save(SEED_MOVIES);
        console.log(`Seeded ${SEED_MOVIES.length} movies`);
    }
};
exports.MoviesSeedService = MoviesSeedService;
exports.MoviesSeedService = MoviesSeedService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(movies_class_1.MoviesClass)),
    __metadata("design:paramtypes", [typeorm_2.Repository])
], MoviesSeedService);
//# sourceMappingURL=movies.seed.js.map