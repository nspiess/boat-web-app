import { Boat } from '../../services/boat.service';

export type BoatRowProps = {
  boat: Boat;
  onShowDetails: (id: number) => void;
};

const BoatRowComponent = ({ boat, onShowDetails }: BoatRowProps) => {
  return (
    <div key={boat.id}>
      <div>
        Name: {boat.name}
        <button onClick={() => onShowDetails(boat.id)}>Show details</button>
      </div>
    </div>
  );
};

export default BoatRowComponent;
