import { Injectable } from '@nestjs/common';
import { Repository, ILike } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { Card } from '../../entities/card.entity';

@Injectable()
export class CardsService {
  constructor(@InjectRepository(Card) private readonly repo: Repository<Card>) {}

  findAll(q?: string) {
    if (!q) return this.repo.find({ order: { id: 'ASC' } });
    return this.repo.find({ where: [{ name: ILike(`%${q}%`) }, { keywords: ILike(`%${q}%`) }] });
  }

  findOne(id: number) {
    return this.repo.findOne({ where: { id } });
  }

  async count() {
    return this.repo.count();
  }
}