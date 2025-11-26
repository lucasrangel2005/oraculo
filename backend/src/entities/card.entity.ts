import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity()
export class Card {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  name!: string;

  @Column()
  arcanaType!: string; // Major | Minor

  @Column({ nullable: true })
  suit?: string; // pentacles, cups, swords, wands

  @Column({ nullable: true })
  number?: number;

  @Column({ type: 'text' })
  uprightMeaning!: string;

  @Column({ type: 'text', nullable: true })
  reversedMeaning?: string;

  @Column({ type: 'text', nullable: true })
  keywords?: string;

  @Column({ nullable: true })
  imageUrl?: string;
}