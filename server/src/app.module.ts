
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UsersClass } from './classes/user.class';
import { MoviesClass } from './classes/movies.class';
import { DataSource } from 'typeorm';
import { AppMod } from './modules/app.mod';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: 'localhost',
      port: 5432,
      username: 'Travel_test',
      password: '1234',
      database: 'travel_planner',
      entities: [UsersClass, MoviesClass],
      synchronize: true,
    }),
    AppMod,
  ]
})
export class AppModule {
    constructor(private dataSource : DataSource) {}
}


//
//postgresql://Travel_test:1234@postgres-db:5432/travel_planner