import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Template } from './schemas/template.schema';

@Injectable()
export class TemplatesService {
  constructor(@InjectModel(Template.name) private templateModel: Model<Template>) {}

  async create(data: any): Promise<Template> {
    const template = new this.templateModel(data);
    return template.save();
  }

  async findAll(): Promise<Template[]> {
    return this.templateModel.find().exec();
  }

  async findOne(id: string): Promise<Template> {
    const template = await this.templateModel.findById(id).exec();
    if (!template) throw new NotFoundException(`Template ${id} non trouvé`);
    return template;
  }

  async update(id: string, update: any): Promise<Template> {
    const template = await this.templateModel.findByIdAndUpdate(id, update, { new: true });
    if (!template) throw new NotFoundException(`Template ${id} non trouvé`);
    return template;
  }

  async remove(id: string): Promise<void> {
    await this.templateModel.findByIdAndDelete(id);
  }
}
