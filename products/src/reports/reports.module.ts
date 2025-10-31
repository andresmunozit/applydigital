import { Module } from '@nestjs/common';
import { ReportsService } from './reports.service';
import { ProductsModule } from 'src/products/products.module';

@Module({
  imports: [ProductsModule],
  providers: [ReportsService],
})
export class ReportsModule {}
