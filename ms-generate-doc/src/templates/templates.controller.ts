import { Controller } from '@nestjs/common';
import { MessagePattern, Payload } from '@nestjs/microservices';
import { TemplatesService } from './templates.service';

@Controller()
export class TemplatesController {
  constructor(private readonly templatesService: TemplatesService) {}

  @MessagePattern('create_template')
  create(@Payload() data: any) {
    return this.templatesService.create(data);
  }

  @MessagePattern('get_templates')
  findAll() {
    return this.templatesService.findAll();
  }

  @MessagePattern('get_template')
  findOne(@Payload() id: string) {
    return this.templatesService.findOne(id);
  }

  @MessagePattern('update_template')
  update(@Payload() payload: { id: string; update: any }) {
    return this.templatesService.update(payload.id, payload.update);
  }

  @MessagePattern('delete_template')
  remove(@Payload() id: string) {
    return this.templatesService.remove(id);
  }
}
