import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { MoviesClass } from '../classes/movies.class';
import { MovieController } from '../controllers/movies.con';
import { MovieService } from '../services/movies.service';
import { MoviesSeedService } from '../seed/movies.seed';
import { AuthModule } from '../auth/auth.module';
import { UsersModule } from './users.module';

@Module({
  imports: [
    UsersModule,
    AuthModule,
    TypeOrmModule.forFeature([MoviesClass]),
  ],
  controllers: [MovieController],
  providers: [MovieService, MoviesSeedService],
})
export class AppMod {}