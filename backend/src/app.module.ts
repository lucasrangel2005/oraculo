import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AuthModule } from './modules/auth/auth.module';
import { CardsModule } from './modules/cards/cards.module';
import { ReadingsModule } from './modules/readings/readings.module';
import { UsersModule } from './modules/users/users.module';
import { FavoritesModule } from './modules/favorites/favorites.module';
import { NotesModule } from './modules/notes/notes.module';
import { User } from './entities/user.entity';
import { Card } from './entities/card.entity';
import { Reading } from './entities/reading.entity';
import { Favorite } from './entities/favorite.entity';
import { Note } from './entities/note.entity';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: process.env.DATABASE_HOST || 'localhost',
      port: Number(process.env.DATABASE_PORT) || 5432,
      username: process.env.DATABASE_USER || 'oraculo',
      password: process.env.DATABASE_PASSWORD || 'oraculo_password',
      database: process.env.DATABASE_NAME || 'oraculo_db',
      entities: [User, Card, Reading, Favorite, Note],
      synchronize: true
    }),
    TypeOrmModule.forFeature([User, Card, Reading, Favorite, Note]),
    AuthModule,
    CardsModule,
    ReadingsModule,
    UsersModule,
    FavoritesModule,
    NotesModule
  ],
  controllers: [],
  providers: []
})
export class AppModule {}