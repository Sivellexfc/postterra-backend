import { IsNotEmpty, IsOptional, IsString } from 'class-validator';

export class CreateBlogDto {
    @IsNotEmpty()
    @IsString()
    title: string;

    @IsNotEmpty()
    content: any;

    @IsNotEmpty()
    @IsString()
    authorId: string;

    @IsOptional()
    @IsString()
    drawingId?: string;
}
