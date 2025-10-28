import { Module } from '@nestjs/common';
import { BlogsService } from './blogs.service';
import { BlogsController } from './blogs.controller';
import { DrawingService } from './drawing/drawing.service';
import {MongooseModule} from "@nestjs/mongoose";
import {Blog, BlogSchema} from "./blog.schema";

@Module({
  imports: [
    MongooseModule.forFeature([{ name: Blog.name, schema: BlogSchema }])
  ],
  providers: [BlogsService, DrawingService],
  controllers: [BlogsController],
  exports: [BlogsService],
})
export class BlogsModule {}
