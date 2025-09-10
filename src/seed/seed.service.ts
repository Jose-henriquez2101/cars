import { CARS_SEED } from "./data/cars.seed";
import { BRAND_SEED } from "./data/brand.seed";
import { Injectable } from '@nestjs/common';
import { CarsService } from "src/cars/cars.service";
import { BrandsService } from "src/brands/brands.service";

@Injectable()
export class SeedService {
  constructor(
    //private readonly carsService: CarsService,
    //private readonly brandsService: BrandsService,
  ) {}

  populateDB() {
    //this.carsService.fillCarsWithSeedData(CARS_SEED);
    //this.brandsService.fillCarsWithSeedData(BRAND_SEED);
    return 'SEED Executed';
  }
}