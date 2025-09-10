import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { Car } from './interfaces/car.interface';
import {v4 as uuid} from 'uuid';
import { CreateCarDto, UpdateCarDto } from './dto';
import { CarsRepository } from './cars.repository';


@Injectable()
export class CarsService {
    constructor(private readonly carsRepository: CarsRepository) {}

    findAll(): Promise<Car[]> {
        return this.carsRepository.finAll();
    }
    findOneById(id: string): Promise<Car> {
        return this.carsRepository.findOneById(id);
    }
    create(createCarDto: CreateCarDto): Promise<Car> {
        return this.carsRepository.create(createCarDto);
    }
    update(id: string, updateCarDto: UpdateCarDto): Promise<Car> {
        return this.carsRepository.update(id, updateCarDto);
    }
    delete (id: string): Promise<void> {
        return this.carsRepository.delete(id);
    }

/*
    private cars = [
    private cars:Car[] = [
        //{ id: uuid(), brand: 'Toyota', model: 'Corolla' },
        //{ id: uuid(), brand: 'Honda', model: 'Civic' },
        //{ id: uuid(), brand: 'Jeep', model: 'Cherokee' }
    ];

    findAll() {
        return this.cars;
    }

    findOneById(id: string) {
        const car = this.cars.find(car => car.id === id);
        if (!car) throw new NotFoundException(`Car with ID ${id} not found`);
        
        return car;
    }
    create(createCarDto: CreateCarDto) {
        const car: Car = {
            id: uuid(),
            ...createCarDto
        };
        this.cars.push(car);
        return car;
    }

    update(id: string, updateCarDto: UpdateCarDto) {
        let carDB = this.findOneById(id);
        if (updateCarDto.id && updateCarDto.id !== id) 
            throw new BadRequestException(`Car id is not valid inside body`);

        this.cars = this.cars.map(car => {
            if (car.id === id) {
                carDB = { ...carDB, ...updateCarDto, id };
                return carDB;
            }
            return car;
        });
        return carDB;
    }

    delete (id: string){
        const car = this.findOneById(id);
        this.cars = this.cars.filter(car => car.id !== id);
        return { message: `Carro con Id ${id} eliminado correctamente` };
    }
    fillCarsWithSeedData(cars: Car[]) {
        this.cars = cars;
    }

*/
}
