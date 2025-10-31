import { Module } from '@nestjs/common';
import { PassportModule } from '@nestjs/passport';
import { ReportsService } from './reports.service';
import { ProductsModule } from 'src/products/products.module';
import { ReportsController } from './reports.controller';

@Module({
    imports: [
        ProductsModule,
        PassportModule, // ensures AuthGuard('jwt') can resolve passport
    ],
    providers: [ReportsService],
    controllers: [ReportsController],
})
export class ReportsModule { }
