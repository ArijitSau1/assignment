import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';


@Entity()
export class Question {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  question: string;

  @Column()
  options: string[];

  @Column()
  correctAnswer: number;
}
