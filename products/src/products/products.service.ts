import { Inject, Injectable } from '@nestjs/common';
import type { LoggerService } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { DataSource, Repository } from 'typeorm';
import { WINSTON_MODULE_NEST_PROVIDER } from 'nest-winston';
import { Product } from './product.entity';
import { SyncProductDto } from './dto/sync-product.dto';
import { ListProductsDto } from './dto/list-products.dto';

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

	async listProducts(query: ListProductsDto)  {
		const page = Math.max(1, query.page ?? 1);
		const limit = Math.min(5, Math.max(1, query.limit ?? 5));
		const skip = (page - 1) * limit;

		const qb = this.repo.createQueryBuilder('p'); // soft-deleted excluded by default

		if (query.name) qb.andWhere('p.name ILIKE :name', { name: `%${query.name}%` });
		if (query.sku) qb.andWhere('p.sku ILIKE :sku', { sku: `%${query.sku}%` });
		if (query.category) qb.andWhere('p.category ILIKE :category', { category: `%${query.category}%` });
		if (query.brand) qb.andWhere('p.brand ILIKE :brand', { brand: `%${query.brand}%` });
		if (query.model) qb.andWhere('p.model ILIKE :model', { model: `%${query.model}%` });
		if (query.color) qb.andWhere('p.color ILIKE :color', { color: `%${query.color}%` });

		if (query.minPrice != null) qb.andWhere('p.price >= :minPrice', { minPrice: query.minPrice });
		if (query.maxPrice != null) qb.andWhere('p.price <= :maxPrice', { maxPrice: query.maxPrice });
		if (query.currency) qb.andWhere('p.currency = :currency', { currency: query.currency });

		qb.orderBy('p.name', 'ASC').addOrderBy('p.id', 'ASC').skip(skip).take(limit);

		const [data, total] = await qb.getManyAndCount();

		return {
			data,
			meta: {
				page,
				limit,
				total,
				pageCount: Math.ceil(total / limit) || 1,
			},
		};
	}

	async removeProductById(id: number): Promise<void> {
		const result = await this.repo.softDelete({ id });
		if (!result.affected) {
		  this.logger.warn(`removeProductById: not found id=${id}`);
		}
	}

	async getDeletedPercentage(): Promise<number> {
		const [total, deleted] = await Promise.all([
			this.repo.count({ withDeleted: true }),
			this.repo
				.createQueryBuilder('p')
				.withDeleted()
				.where('p.deletedAt IS NOT NULL')
				.getCount(),
		]);

		if (total === 0) return 0;
		return (deleted / total) * 100;
	}
}
