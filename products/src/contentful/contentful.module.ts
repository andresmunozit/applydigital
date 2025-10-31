import { Module } from '@nestjs/common';
import { HttpModule } from '@nestjs/axios';
import { ContentfulService } from './contentful.service';

@Module({
  imports: [
    HttpModule.register({
      timeout: 5000,
      maxRedirects: 5,
    })
  ],
  providers: [ContentfulService],
  exports: [ContentfulService],
})
export class ContentfulModule {}
