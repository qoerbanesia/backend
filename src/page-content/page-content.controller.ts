import { Controller, Get, Post, Body, Param, UseGuards } from '@nestjs/common';
import { PageContentService } from './page-content.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@Controller('page-content')
export class PageContentController {
  constructor(private readonly pageContentService: PageContentService) {}

  @Get(':key')
  findOne(@Param('key') key: string) {
    return this.pageContentService.findOne(key);
  }

  @Post(':key')
  @UseGuards(JwtAuthGuard)
  update(@Param('key') key: string, @Body() content: any) {
    return this.pageContentService.update(key, content);
  }
}
