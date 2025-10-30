import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document as MongooseDocument } from 'mongoose';

@Schema({ timestamps: true })
export class Document extends MongooseDocument {
  @Prop({ required: true })
  title: string;

  @Prop({ required: true })
  type: string;

  @Prop({ required: true })
  templateId: string; // Référence à Template

  @Prop({ required: true })
  userId: string; // ID utilisateur externe

  @Prop({ type: Object, required: true })
  content: Record<string, any>; // Valeurs réelles des variables

  @Prop()
  rendered?: string; // Rendu final HTML / PDF

  @Prop({ enum: ['pdf', 'docx', 'html'], default: 'html' })
  mimeType: string;

  @Prop({ default: false })
  isFavorite: boolean;
}

export const DocumentSchema = SchemaFactory.createForClass(Document);
