import { CreateBrandDto } from "./dto/create-brand.dto";
import { Injectable } from "@nestjs/common";
import { Brand } from "./entities/brand.entity";
import { v4 as uuid } from "uuid";
import { Repository } from "typeorm";
import { InjectRepository } from "@nestjs/typeorm";

export class BrandService {
    constructor(
        @InjectRepository(Brand)
        private readonly brandRepo: Repository<Brand>,
    ) {}

    async create(createBrandDto: CreateBrandDto): Promise<Brand> {
        const brand = this.brandRepo.create(createBrandDto);
        return await this.brandRepo.save(brand);
    }
    async findAll(): Promise<Brand[]> {
        return this.brandRepo.find();
    }
    async findOne(id: string): Promise<Brand> {
        const brand = await this.brandRepo.findOneBy({id});
        if (!brand) throw new Error(`Brand with ID ${id} not found`);
        return brand;
    }
    async update(id: string, updateBrandDto: CreateBrandDto): Promise<Brand> {
        let brandDB = await this.findOne(id);
        this.brandRepo.merge(brandDB, updateBrandDto);
        return this.brandRepo.save(brandDB);
    }
    async remove(id: string): Promise<void> {
        const brand = await this.findOne(id);
        await this.brandRepo.remove(brand);
    }
    /*
    private brands: Brand[] = [];

    create(CreateBrandDto: CreateBrandDto) {
        const {name} = CreateBrandDto;
        const brand: Brand = {
            id: uuid(),
            name: name.toLocaleLowerCase(),
            createAt: new Date().getTime(),
        };
        this.brands.push(brand);
        return brand;
    }
    findAll() {
        return this.brands;
    }
    findOne(id: string) {
        const brand = this.brands.find(brand => brand.id === id);
        if (!brand) throw new Error(`Brand with ID ${id} not found`);
        return brand;
    }
    update(id: string, updateBrandDto: CreateBrandDto) {
        let brandDB = this.findOne(id);

        this.brands = this.brands.map(brand => {
            if (brand.id === id) {
                brandDB.updateAt = new Date().getTime();
                brandDB = { ...brandDB, ...updateBrandDto};
                return brandDB;
            }
            return brand;
        });
        return brandDB;
    }
    remove(id: string) {
        this.brands = this.brands.filter(brand => brand.id !== id);
    }

    fillCarsWithSeedData(brands: Brand[]) {
        this.brands = brands;
    }
    */
}