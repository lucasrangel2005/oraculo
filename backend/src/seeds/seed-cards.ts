import 'reflect-metadata';
import { DataSource } from 'typeorm';
import * as fs from 'fs';
import * as path from 'path';
import { Card } from '../entities/card.entity';
import * as dotenv from 'dotenv';
dotenv.config();

const AppDataSource = new DataSource({
  type: 'postgres',
  host: process.env.DATABASE_HOST || 'localhost',
  port: Number(process.env.DATABASE_PORT) || 5432,
  username: process.env.DATABASE_USER || 'oraculo',
  password: process.env.DATABASE_PASSWORD || 'oraculo_password',
  database: process.env.DATABASE_NAME || 'oraculo_db',
  entities: [Card],
  synchronize: true
});

async function runSeed() {
  await AppDataSource.initialize();
  const repo = AppDataSource.getRepository(Card);
  const raw = fs.readFileSync(path.join(__dirname, 'cards.seed.json'), 'utf-8');
  const cards = JSON.parse(raw);
  for (const c of cards) {
    const exists = await repo.findOne({ where: { name: c.name } });
    if (!exists) {
      const ent = repo.create(c);
      await repo.save(ent);
      console.log('Inserted', c.name);
    } else {
      console.log('Skipped', c.name);
    }
  }
  await AppDataSource.destroy();
}

runSeed().catch((e) => {
  console.error(e);
  process.exit(1);
});