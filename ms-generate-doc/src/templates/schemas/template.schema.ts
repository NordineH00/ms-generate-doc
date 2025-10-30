import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

@Schema({ timestamps: true })
export class Template extends Document {
  @Prop({ required: true })
  name: string;

  @Prop({ required: true })
  type: string;

  @Prop({ required: true })
  content: string;

@Prop({ type: Object })
variables: Record<
  string,
  {
    key?: string;
    label?: string;
    type: 'string' | 'number' | 'array' | 'subtemplate';
    required?: boolean;
    defaultValue?: any;
    refId?: string; // ObjectId du SubTemplate si type=subtemplate
  }
>;


  @Prop()
  description?: string;

  @Prop()
  previewUrl?: string;

  @Prop()
  createdBy: string;
}

export const TemplateSchema = SchemaFactory.createForClass(Template);
