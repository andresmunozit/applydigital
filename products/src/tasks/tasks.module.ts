import { Module } from '@nestjs/common';
import { TasksService } from './tasks.service';
import { ContentfulModule } from 'src/contentful/contentful.module';
import { ProductsModule } from 'src/products/products.module';

@Module({
  imports: [ContentfulModule, ProductsModule],
  providers: [TasksService],
})
export class TasksModule {}
