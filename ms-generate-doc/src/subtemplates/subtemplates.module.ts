import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { SubTemplate, SubTemplateSchema } from './schemas/subtemplate.schema';
import { SubTemplatesService } from './subtemplates.service';
import { SubTemplatesController } from './subtemplates.controller';

@Module({
  imports: [MongooseModule.forFeature([{ name: SubTemplate.name, schema: SubTemplateSchema }])],
  controllers: [SubTemplatesController],
  providers: [SubTemplatesService],
  exports: [SubTemplatesService], 
})
export class SubTemplatesModule {}
