import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { SubTemplate } from './schemas/subtemplate.schema';

@Injectable()
export class SubTemplatesService {
  constructor(@InjectModel(SubTemplate.name) private subTemplateModel: Model<SubTemplate>) {}

  async create(data: any): Promise<SubTemplate> {
    const sub = new this.subTemplateModel(data);
    return sub.save();
  }

  async findAll(): Promise<SubTemplate[]> {
    return this.subTemplateModel.find().exec();
  }

  async findOne(id: string): Promise<SubTemplate> {
    const sub = await this.subTemplateModel.findById(id).exec();
    if (!sub) throw new NotFoundException(`SubTemplate ${id} non trouvé`);
    return sub;
  }

  async update(id: string, update: any): Promise<SubTemplate> {
    const sub = await this.subTemplateModel.findByIdAndUpdate(id, update, { new: true });
    if (!sub) throw new NotFoundException(`SubTemplate ${id} non trouvé`);
    return sub;
  }

  async remove(id: string): Promise<void> {
    await this.subTemplateModel.findByIdAndDelete(id);
  }
}
