import { Controller, Get, Query } from '@nestjs/common';
import { ProductsService } from './products.service';
import { ListProductsDto } from './dto/list-products.dto';

@Controller('api/products')
export class ProductsController {
    constructor(private productsService: ProductsService) {}

    @Get()
    listProducts(@Query() query: ListProductsDto) {
        return this.productsService.listProducts(query);
    }
}
