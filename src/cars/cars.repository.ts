import { Injectable, NotFoundException } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { Car } from "./entities/car.entitiy";
import { CreateCarDto } from "./dto/create-car.dto";
import { UpdateCarDto } from "./dto/update-car.dto";

@Injectable()
export class CarsRepository {
    constructor(
        @InjectRepository(Car)
        private readonly carRepo: Repository<Car>,
    ) {}
    async finAll(): Promise<Car[]> {
        return this.carRepo.find();
    }
    async findOneById(id: string): Promise<Car> {
        const car = await this.carRepo.findOneBy({id});
        if(!car) throw new NotFoundException(`Car with id ${id} not found`);
        return car;
    }
    async create(createCarDto: CreateCarDto): Promise<Car> {
        //TypeORM ya genera el UUID automáticamente
        const car = this.carRepo.create(createCarDto);
        return await this.carRepo.save(car);
    }
    async update(id: string, updateCarDto: UpdateCarDto): Promise<Car> {
        const car = await this.findOneById(id);

        //merge datos nuevos con los anteriores
        const updatedCar = this.carRepo.merge(car, updateCarDto);
        return await this.carRepo.save(updatedCar);
    }
    async delete(id: string): Promise<void> {
        const car = await this.findOneById(id);
        await this.carRepo.remove(car);
    }
    
}