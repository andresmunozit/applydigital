import { Controller, Get, Delete, Query, Param, ParseIntPipe } from '@nestjs/common';
import { ProductsService } from './products.service';
import { ListProductsDto } from './dto/list-products.dto';

@Controller('api/products')
export class ProductsController {
    constructor(private productsService: ProductsService) {}

    @Get()
    listProducts(@Query() query: ListProductsDto) {
        return this.productsService.listProducts(query);
    }

    @Delete('/:id')
    removeById(@Param('id', ParseIntPipe) id: number) {
      return this.productsService.removeProductById(id);
    }
}
