import { Injectable } from '@nestjs/common';
import { Cron, CronExpression } from '@nestjs/schedule';
import { ContentfulService } from 'src/contentful/contentful.service';

@Injectable()
export class TasksService {
    constructor(private contentfulService: ContentfulService) {}

    @Cron(CronExpression.EVERY_HOUR)
    async fetchProducts() {
        const products = await this.contentfulService.fetchProducts();
        console.log(`fetched products length ${products.length}`);
        // TODO: Implement centralized logging
        // TODO: Implement the actual persistence/upsert
    }
}
