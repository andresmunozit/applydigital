import { Controller, Get, UseGuards } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { ReportsService } from './reports.service';

@UseGuards(AuthGuard('jwt'))
@Controller('api/reports')
export class ReportsController {
    constructor(private readonly reportsService: ReportsService) { }

    @Get('percentage-of-deleted-products')
    getPercentageOfDeletedProducts() {
        return this.reportsService.getDeletedProductsPercentage();
    }
}
