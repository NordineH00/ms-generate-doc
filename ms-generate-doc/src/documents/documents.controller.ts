import { Controller } from '@nestjs/common';
import { MessagePattern, Payload } from '@nestjs/microservices';
import { DocumentsService } from './documents.service';

@Controller()
export class DocumentsController {
  constructor(private readonly documentsService: DocumentsService) {}

  @MessagePattern('create_document')
  create(@Payload() data: any) {
    return this.documentsService.create(data);
  }

  @MessagePattern('get_documents')
  findAll() {
    return this.documentsService.findAll();
  }

  @MessagePattern('get_document')
  findOne(@Payload() id: string) {
    return this.documentsService.findOne(id);
  }

  @MessagePattern('update_document')
  update(@Payload() payload: { id: string; update: any }) {
    return this.documentsService.update(payload.id, payload.update);
  }

  @MessagePattern('delete_document')
  remove(@Payload() id: string) {
    return this.documentsService.remove(id);
  }
}
