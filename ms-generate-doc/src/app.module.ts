import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { MongooseModule } from '@nestjs/mongoose';
import { TemplatesModule } from './templates/templates.module';
import { DocumentsModule } from './documents/documents.module';
import { SubTemplatesModule } from './subtemplates/subtemplates.module';

@Module({
  imports: [
    ConfigModule.forRoot(),
    MongooseModule.forRoot(`${process.env.MONGO_DB}`),
    TemplatesModule,
    DocumentsModule,
    SubTemplatesModule
    ]})
export class AppModule {}
