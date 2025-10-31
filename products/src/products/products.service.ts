import { Inject, Injectable } from '@nestjs/common';
import type { LoggerService } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { DataSource, Repository } from 'typeorm';
import { WINSTON_MODULE_NEST_PROVIDER } from 'nest-winston';
import { Product } from './product.entity';
import { SyncProductDto } from './dto/sync-product.dto';

@Injectable()
export class ProductsService {
    constructor(
        @Inject(WINSTON_MODULE_NEST_PROVIDER)
        private readonly logger: LoggerService,
        @InjectRepository(Product)
        private repo: Repository<Product>,
		private readonly dataSource: DataSource
    ) {}

	// We assume sku uniqueness
    async syncProducts(products: SyncProductDto[]): Promise<void> {
		const incomingSkus = products.map((p) => p.sku);

		this.dataSource.transaction(async (manager) => {
			const r = manager.getRepository(Product);

			// 1. UPSERT all incoming rows (create/update by SKU)
			const CHUNK = 1000;
			for (let i = 0; i < products.length; i += CHUNK) {
				const slice = products.slice(i, i + CHUNK);

				await r.upsert(
					slice.map((p) => ({
						sku: p.sku,
						name: p.name,
						brand: p.brand,
						model: p.model,
						category: p.category,
						color: p.color,
						price: p.price,
						currency: p.currency,
						stock: p.stock,
					})),
					{
						conflictPaths: ['sku'],
						skipUpdateIfNoValuesChanged: true,
					}
				)
			}

			// 2. DELETE ORPHANS
			if (incomingSkus.length === 0) {
				await r.createQueryBuilder().delete().from(Product).execute();
			} else {
				await r
					.createQueryBuilder('p')
					.delete()
					.from(Product)
					.where('sku NOT IN (:...skus)', { skus: incomingSkus })
					.execute()
			}
		}).catch((error) => {
			this.logger.error('synchronizing products:', error.message)
			throw error;
		});
    }
}
