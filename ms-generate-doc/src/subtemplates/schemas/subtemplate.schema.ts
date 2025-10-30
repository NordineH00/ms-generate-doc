import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document as MongooseDocument } from 'mongoose';

@Schema({ timestamps: true })
export class SubTemplate extends MongooseDocument {
  @Prop({ required: true })
  name: string;

  @Prop({ required: true })
  content: string; // squelette HTML avec placeholders

  @Prop({ type: [String], default: [] })
  variables: string[]; // liste des noms de variables attendues

  @Prop()
  description?: string;

  @Prop()
  createdBy: string;
}

export const SubTemplateSchema = SchemaFactory.createForClass(SubTemplate);
