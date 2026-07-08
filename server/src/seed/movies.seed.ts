import { Injectable, OnModuleInit } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { MoviesClass } from '../classes/movies.class';

const SEED_MOVIES: Omit<MoviesClass, 'id'>[] = [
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

@Injectable()
export class MoviesSeedService implements OnModuleInit {
  constructor(
    @InjectRepository(MoviesClass)
    private moviesRepository: Repository<MoviesClass>,
  ) {}

  async onModuleInit() {
    const count = await this.moviesRepository.count();
    if (count > 0) return;

    await this.moviesRepository.save(SEED_MOVIES);
    console.log(`Seeded ${SEED_MOVIES.length} movies`);
  }
}