import {Entity, PrimaryGeneratedColumn, Column} from 'typeorm';

@Entity()
export class Car {
    @PrimaryGeneratedColumn()
    id: string;

    @Column()
    brand: string;

    @Column()
    model: string;
}