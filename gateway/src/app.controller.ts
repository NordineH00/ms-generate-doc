import { Body, Controller, Get, Param, Post, Put, Delete } from '@nestjs/common';
import { AppService } from './app.service';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  // Templates
  @Post('templates')
  createTemplate(@Body() body: any) {
    return this.appService.createTemplate(body);
  }

  @Get('templates')
  getTemplates() {
    return this.appService.getTemplates();
  }

  // SubTemplates
  @Post('subtemplates')
  createSubTemplate(@Body() body: any) {
    return this.appService.createSubTemplate(body);
  }

  @Get('subtemplates')
  getSubTemplates() {
    return this.appService.getSubTemplates();
  }

  @Get('subtemplates/:id')
  getSubTemplate(@Param('id') id: string) {
    return this.appService.getSubTemplate(id);
  }

  @Put('subtemplates/:id')
  updateSubTemplate(@Param('id') id: string, @Body() body: any) {
    return this.appService.updateSubTemplate(id, body);
  }

  @Delete('subtemplates/:id')
  deleteSubTemplate(@Param('id') id: string) {
    return this.appService.deleteSubTemplate(id);
  }

  // Documents
  @Post('documents')
  createDocument(@Body() body: any) {
    return this.appService.createDocument(body);
  }

  @Get('documents')
  getDocuments() {
    return this.appService.getDocuments();
  }

  @Get('documents/:id')
  getDocument(@Param('id') id: string) {
    return this.appService.getDocument(id);
  }
}
