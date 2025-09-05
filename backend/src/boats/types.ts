export type Boat = {
  id: number;
  name: string;
  description: string;
};

export type BoatWithoutId = Omit<Boat, 'id'>;
