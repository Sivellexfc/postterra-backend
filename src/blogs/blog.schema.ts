import {Prop, Schema, SchemaFactory} from '@nestjs/mongoose';
import mongoose, { Document, Types } from 'mongoose';

export type BlogDocument = Blog & Document;

@Schema({ timestamps: true })
export class Blog extends Document {
  @Prop() title: string;
  @Prop({type:Object}) content: any;
  @Prop() authorId: string;
  @Prop({ type: mongoose.Schema.Types.ObjectId, ref: 'Drawing' })
  drawingId: string;
}
export const BlogSchema = SchemaFactory.createForClass(Blog);

