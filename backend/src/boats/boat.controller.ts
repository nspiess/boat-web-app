import {
  Body,
  Controller,
  Delete,
  Get,
  NotFoundException,
  Param,
  Post,
  Put,
} from '@nestjs/common';
import { BoatService } from './boat.service';
import type { Boat, BoatWithoutId } from './types';

// TODO add swagger
@Controller('boat')
export class BoatController {
  constructor(private boatService: BoatService) {}

  @Get()
  getAll() {
    return this.boatService.getAll();
  }

  @Get(':id')
  get(@Param('id') id: number) {
    const boat = this.boatService.get(id);
    if (!boat) {
      throw new NotFoundException('Unknown id');
    }
    return boat;
  }

  @Post()
  add(@Body() boat: BoatWithoutId) {
    // TODO add validation
    return this.boatService.add(boat);
  }

  @Put(':id')
  update(@Param('id') id: number, @Body() boat: Omit<Boat, 'id'>) {
    // TODO add validation
    return this.boatService.update({ ...boat, id });
  }

  @Delete(':id')
  delete(@Param('id') id: number) {
    return this.boatService.delete(id);
  }
}
