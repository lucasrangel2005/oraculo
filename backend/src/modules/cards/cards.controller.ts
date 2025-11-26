import { Controller, Get, Param, Query } from '@nestjs/common';
import { CardsService } from './cards.service';

@Controller('api/cards')
export class CardsController {
  constructor(private readonly cards: CardsService) {}

  @Get()
  list(@Query('q') q?: string) {
    return this.cards.findAll(q);
  }

  @Get(':id')
  get(@Param('id') id: string) {
    return this.cards.findOne(Number(id));
  }
}