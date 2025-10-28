import { Injectable } from '@nestjs/common';
import {InjectModel} from "@nestjs/mongoose";
import {Blog} from "./blog.schema";
import { Model } from 'mongoose';
import {CreateBlogDto} from "./dto/create-blog-dto";

@Injectable()
export class BlogsService {
    constructor(@InjectModel("Blog") private blogModel: Model<Blog>) {}

    async findAll(): Promise<Blog[]> {
        return this.blogModel.find({},{content: 0}).exec();
    }

    async findById(id:string): Promise<Blog | null> {
        return this.blogModel.findById(id).exec();
    }

    async create(createBlogDto: CreateBlogDto) {
        const newBlog = new this.blogModel(createBlogDto);
        return newBlog.save();
    }


}
