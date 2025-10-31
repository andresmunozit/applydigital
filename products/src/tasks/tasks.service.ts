import { Inject, Injectable } from '@nestjs/common';
import { Cron, CronExpression, Timeout } from '@nestjs/schedule';
import type { LoggerService } from '@nestjs/common';
import { WINSTON_MODULE_NEST_PROVIDER } from 'nest-winston';
import { ContentfulService } from 'src/contentful/contentful.service';
import { ProductsService } from 'src/products/products.service';

interface Product {
	sku: string;
	name: string;
	brand: string;
	model: string;
	category: string;
	color: string;
	price: number;
	currency: string;
	stock: number;
}
@Injectable()
export class TasksService {
    constructor(
        private contentfulService: ContentfulService,
        private productsService: ProductsService,
        @Inject(WINSTON_MODULE_NEST_PROVIDER)
        private readonly logger: LoggerService,
    ) {}

    @Cron(CronExpression.EVERY_HOUR)
    async fetchProducts() {
        let products: Product[] = [];

        try {
            products = await this.contentfulService.fetchProducts();
            this.logger.log(`fetched products length ${products.length}`);
        } catch(error) {
            this.logger.error(`error fetching products:`, error.message);
            throw error;
        }

        try {
            await this.productsService.syncProducts(products);
            this.logger.log('products updated');
        } catch(error) {
            this.logger.error('updating products:', error.message);
            throw error;
        }
    }

    @Timeout(0)
    async fetchProductsOnBootstrap() {
        await this.fetchProducts();
    }
}
