import { Controller, Get, Post, Put, Delete, Body, Param } from '@nestjs/common';
import { BannersService } from './banners.service';
import { Banner } from './banner.entity';

@Controller('banners')
export class BannersController {
  constructor(private readonly bannersService: BannersService) {}

  @Get()
  findAll() {
    return this.bannersService.findAll();
  }

  @Post()
  create(@Body() banner: Partial<Banner>) {
    return this.bannersService.create(banner);
  }

  @Post('bulk')
  saveAll(@Body() banners: Banner[]) {
    return this.bannersService.saveAll(banners);
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() banner: Partial<Banner>) {
    return this.bannersService.update(+id, banner);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.bannersService.remove(+id);
  }
}
