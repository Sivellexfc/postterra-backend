import {Prop, Schema, SchemaFactory} from '@nestjs/mongoose';
import mongoose from "mongoose";

@Schema({timestamps: true})
export class Drawing extends Document {
    @Prop({ type: mongoose.Schema.Types.ObjectId, ref: 'Blog' })
    blogId: string;

    @Prop() userId: string;

    @Prop({
        paragraphIndex: Number,
        charStart: Number,
        charEnd: Number,
    })
    anchor: any;

    @Prop({
        type: [
            {
                color: String,
                width: Number,
                points: [{ x: Number, y: Number }],
            },
        ],
    })
    paths: any[];
}

export const DrawingSchema = SchemaFactory.createForClass(Drawing);
