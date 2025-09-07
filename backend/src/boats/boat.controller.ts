import {
  Body,
  Controller,
  Delete,
  Get,
  Logger,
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
  private readonly logger: Logger = new Logger(this.constructor.name);
  constructor(private boatService: BoatService) {}

  @Get()
  getAll() {
    return this.boatService.getAll();
  }

  @Get(':id')
  get(@Param('id') id: string) {
    this.logger.log(`get with id ${id}`);
    const boat = this.boatService.get(parseInt(id));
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
  update(@Param('id') id: string, @Body() boat: Omit<Boat, 'id'>) {
    // TODO add validation
    return this.boatService.update({ ...boat, id: parseInt(id) });
  }

  @Delete(':id')
  delete(@Param('id') id: number) {
    return this.boatService.delete(id);
  }
}
