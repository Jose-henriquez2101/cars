import {Entity, PrimaryGeneratedColumn, Column} from 'typeorm';
export class Brand {
  @PrimaryGeneratedColumn()
  id: string;

  @Column()
  name: string;

  @Column()
  createAt: Number;

  @Column()
  updateAt?: Number;
}
