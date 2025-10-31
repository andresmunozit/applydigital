import { Injectable } from '@nestjs/common';
import { Cron, CronExpression } from '@nestjs/schedule';

@Injectable()
export class TasksService {
    @Cron(CronExpression.EVERY_HOUR)
    fetchProducts() {
        // TODO: Implement actual fetch logic
        console.log('This will be executed periodically');
    }
}
