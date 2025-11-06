import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Document } from './schemas/document.schema';
import { TemplatesService } from '../templates/templates.service';
import { SubTemplatesService } from '../subtemplates/subtemplates.service';

@Injectable()
export class DocumentsService {
  constructor(
    @InjectModel(Document.name) private documentModel: Model<Document>,
    private readonly templatesService: TemplatesService,
    private readonly subTemplatesService: SubTemplatesService,
  ) {}

  async create(data: any): Promise<Document> {
    const doc = new this.documentModel(data);
    doc.rendered = await this.generateRendered(doc);
    return doc.save();
  }

  async findAll(): Promise<Document[]> {
    return this.documentModel.find().exec();
  }

  async findOne(id: string): Promise<Document> {
    const doc = await this.documentModel.findById(id).exec();
    if (!doc) throw new NotFoundException(`Document ${id} non trouvé`);
    return doc;
  }

  async update(id: string, update: any): Promise<Document> {
    const doc = await this.documentModel.findByIdAndUpdate(id, update, { new: true });
    if (!doc) throw new NotFoundException(`Document ${id} non trouvé`);
    doc.rendered = await this.generateRendered(doc);
    await doc.save();
    return doc;
  }

  async remove(id: string): Promise<{ success: boolean }> {
  const doc = await this.documentModel.findByIdAndDelete(id);
  if (!doc) throw new NotFoundException(`Document ${id} non trouvé`);
  return { success: true }; // <-- renvoie un élément
}


  // Méthode interne pour générer le rendu HTML en fusionnant template + subtemplates
 private async generateRendered(doc: Document): Promise<string> {
  const template = await this.templatesService.findOne(doc.templateId);
  let rendered = template.content;

  // Fonction utilitaire pour remplacer un placeholder par une valeur sécurisée
  const safeReplace = (templateStr: string, key: string, value: unknown): string =>
    templateStr.replace(new RegExp(`{{${key}}}`, 'g'), String(value ?? ''));

  // Parcours des variables du template
  for (const [key, variable] of Object.entries(template.variables)) {
    if (variable.type === 'subtemplate' && variable.refId) {
      // Récupérer le subtemplate correspondant
      const subTemplate = await this.subTemplatesService.findOne(variable.refId);

      // Récupérer les valeurs du document pour ce subtemplate (tableau)
      const values: Record<string, unknown>[] = Array.isArray(doc.content[key])
        ? doc.content[key]
        : [];

      // Générer le rendu du subtemplate
      let subRendered = '';
      values.forEach((item) => {
        let subContent = subTemplate.content;
        Object.entries(item).forEach(([subKey, subValue]) => {
          subContent = safeReplace(subContent, subKey, subValue);
        });
        subRendered += subContent;
      });

      // Remplacer le placeholder du subtemplate dans le template principal
      rendered = safeReplace(rendered, key, subRendered);
    } else {
      // Variable simple
      const value = doc.content[key];
      rendered = safeReplace(rendered, key, value);
    }
  }

  return rendered;
}

}
