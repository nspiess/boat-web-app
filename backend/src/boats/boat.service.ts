import { Injectable, NotFoundException } from '@nestjs/common';
import { Boat, BoatWithoutId } from './types';

@Injectable()
export class BoatService {
  // TODO add proper persistence
  private boats: Boat[] = [];

  getAll(): Boat[] {
    return this.boats;
  }

  get(id: number) {
    return this.boats.find((b) => b.id === id);
  }

  add(boat: BoatWithoutId): Boat {
    const id = this.generateId();
    const added: Boat = { ...boat, id: id };
    this.boats.push(added);
    return added;
  }

  private generateId() {
    let id = Math.floor(Math.random() * 10000);
    while (this.boats.find((b) => b.id === id)) {
      id = Math.floor(Math.random() * 10000);
    }
    return id;
  }

  update(boat: Boat): Boat | undefined {
    if (this.boats.find((b) => b.id === boat.id)) {
      this.boats = this.boats.map((b) => {
        if (b.id === boat.id) {
          return { ...b, ...boat, id: b.id };
        } else {
          return b;
        }
      });
      return this.boats.find((b) => b.id === boat.id);
    } else {
      throw new NotFoundException('No boat for id ' + boat.id + 'found');
    }
  }

  delete(id: number) {
    this.boats = this.boats.filter((b) => b.id === id);
  }
}
