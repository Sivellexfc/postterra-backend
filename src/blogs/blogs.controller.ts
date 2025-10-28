import {Body, Controller, Get, Param, Post} from '@nestjs/common';
import {BlogsService} from "./blogs.service";
import {CreateBlogDto} from "./dto/create-blog-dto";

@Controller('/api/v1/blogs')
export class BlogsController {
    constructor(private blogService: BlogsService) {
    }

    @Get()
    getAll(){
        return this.blogService.findAll();
    }

    @Get('/get/:id')
    getById(@Param('id') id: string) {
        return this.blogService.findById(id);
    }

    @Post('/new')
    create(@Body() createBlogDto: CreateBlogDto){
        return this.blogService.create(createBlogDto);
    }

}
