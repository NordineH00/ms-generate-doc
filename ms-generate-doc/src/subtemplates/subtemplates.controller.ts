import { Controller } from '@nestjs/common';
import { MessagePattern, Payload } from '@nestjs/microservices';
import { SubTemplatesService } from './subtemplates.service';

@Controller()
export class SubTemplatesController {
  constructor(private readonly subTemplatesService: SubTemplatesService) {}

  @MessagePattern('create_subtemplate')
  create(@Payload() data: any) {
    return this.subTemplatesService.create(data);
  }

  @MessagePattern('get_subtemplates')
  findAll() {
    return this.subTemplatesService.findAll();
  }

  @MessagePattern('get_subtemplate')
  findOne(@Payload() id: string) {
    return this.subTemplatesService.findOne(id);
  }

  @MessagePattern('update_subtemplate')
  update(@Payload() payload: { id: string; update: any }) {
    return this.subTemplatesService.update(payload.id, payload.update);
  }

  @MessagePattern('delete_subtemplate')
  remove(@Payload() id: string) {
    return this.subTemplatesService.remove(id);
  }
}
