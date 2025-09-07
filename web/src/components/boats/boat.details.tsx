import boatService, { Boat } from '../../services/boat.service';
import './boat.detail.css';
import { useMemo, useState } from 'react';
import BoatForm from './boat.form';
import { useParams } from 'react-router-dom';

const BoatDetails = () => {
  console.log('boat details');
  const params = useParams();
  const id = parseInt(params.id as string);
  const [reload, setReload] = useState(0);
  const [boat, setBoat] = useState<Boat | undefined>();

  useMemo(() => boatService.getBoat(id), [reload])
    .then(setBoat)
    .catch((err) => console.log(err));

  const updateBoat = async (boat: Partial<Boat>) => {
    boatService
      .updateBoat(id, boat)
      .then(() => setReload(reload + 1))
      .catch((err) => console.log(err));
  };

  return (
    <div>
      <div>Boat {id}</div>
      <BoatForm
        boat={boat}
        onSubmit={updateBoat}
        resetAfterSubmit={false}
      ></BoatForm>
    </div>
  );
};

export default BoatDetails;
