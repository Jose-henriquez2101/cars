import { Injectable, NotFoundException } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { Brand } from "./entities/brand.entity";
import { CreateBrandDto } from "./dto/create-brand.dto";
import { UpdateBrandDto } from "./dto/update-brand.dto";

@Injectable()
export class CarsRepository {
    constructor(
        @InjectRepository(Brand)
        private readonly brandRepo: Repository<Brand>,
    ) {}
    async finAll(): Promise<Brand[]> {
        return this.brandRepo.find();
    }
    async findOneById(id: string): Promise<Brand> {
        const brand = await this.brandRepo.findOneBy({id});
        if(!brand) throw new NotFoundException(`Car with id ${id} not found`);
        return brand;
    }
    async create(createBrandDto: CreateBrandDto): Promise<Brand> {
        //TypeORM ya genera el UUID automáticamente
        const brand = this.brandRepo.create(createBrandDto);
        return await this.brandRepo.save(brand);
    }
    async update(id: string, updateBrandDto: UpdateBrandDto): Promise<Brand> {
        const brand = await this.findOneById(id);

        //merge datos nuevos con los anteriores
        const updatedBrand = this.brandRepo.merge(brand, updateBrandDto);
        return await this.brandRepo.save(updatedBrand);
    }
    async delete(id: string): Promise<void> {
        const brand = await this.findOneById(id);
        await this.brandRepo.remove(brand);
    }
    
}