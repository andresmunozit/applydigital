import { Inject, Injectable } from '@nestjs/common';
import { Cron, CronExpression } from '@nestjs/schedule';
import type { LoggerService } from '@nestjs/common';
import { WINSTON_MODULE_NEST_PROVIDER } from 'nest-winston';
import { ContentfulService } from 'src/contentful/contentful.service';

@Injectable()
export class TasksService {
    constructor(
        private contentfulService: ContentfulService,
        @Inject(WINSTON_MODULE_NEST_PROVIDER)
        private readonly logger: LoggerService,
    ) {}

    @Cron(CronExpression.EVERY_HOUR)
    async fetchProducts() {
        try {
            const products = await this.contentfulService.fetchProducts();
            this.logger.log(`fetched products length ${products.length}`);
        } catch(error) {
            this.logger.error(`error fetching products:`, error.message);
            throw error;
        }
        // TODO: Implement the actual persistence/upsert
    }
}
