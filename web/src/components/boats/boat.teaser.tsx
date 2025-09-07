import { Boat } from '../../services/boat.service';

export type BoatTeaserProps = {
  boat: Boat;
};

const BoatTeaser = ({ boat }: BoatTeaserProps) => {
  console.log('boat teaser');
  return (
    <div key={boat.id}>
      <div>
        <span>{boat.id}</span>
        <span>Boat Name: {boat.name}</span>
      </div>
    </div>
  );
};

export default BoatTeaser;
