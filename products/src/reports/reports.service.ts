import { Injectable } from '@nestjs/common';
import { ProductsService } from 'src/products/products.service';

@Injectable()
export class ReportsService {
    constructor(private productsService: ProductsService) {}

    getDeletedProductsPercentage() {
        return this.productsService.getDeletedPercentage();
    }
}
