import { Module } from '@nestjs/common';
import { TasksService } from './tasks.service';
import { ContentfulModule } from 'src/contentful/contentful.module';

@Module({
  imports: [ContentfulModule],
  providers: [TasksService],
})
export class TasksModule {}
