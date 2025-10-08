import { Prop, Schema } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

export type BlogDocument = Blog & Document;

@Schema({ timestamps: true })
export class Blog {
  @Prop({ required: true })
  title: string;

  @Prop({ type: String, required: true })
  content: string;

  @Prop({
    type: [
      {
        type: { type: String, enum: ['diagram', 'draw'] },
        refId: { type: Types.ObjectId },
        position: { type: Number, required: true },
      },
    ],
    default: [],
  })
  embeds: {
    type: string;
    refId: Types.ObjectId;
    position: number;
  }[];
}
