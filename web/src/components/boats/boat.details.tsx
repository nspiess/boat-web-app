import boatService, { Boat } from '../../services/boat.service';
import './boat.detail.css';
import { useMemo, useState } from 'react';
import BoatForm from './boat.form';
import { useParams } from 'react-router-dom';

const BoatDetails = () => {
  const params = useParams();
  const id = parseInt(params.id as string);
  const [reload, setReload] = useState(0);
  const [boat, setBoat] = useState<Boat | undefined>();
  const [message, setMessage] = useState<string>('');

  useMemo(() => boatService.getBoat(id), [reload])
    .then(setBoat)
    .catch((err) => console.log(err));

  const updateBoat = async (boat: Partial<Boat>) => {
    boatService
      .updateBoat(id, boat)
      .then(() => {
        setMessage('Update successful');
        setReload(reload + 1);
      })
      .catch((err) => setMessage('Update failed'));
  };

  return (
    <div className={'card-container card'}>
      <div>
        <b>Boat #{id}</b>
      </div>
      <BoatForm
        boat={boat}
        onSubmit={updateBoat}
        resetAfterSubmit={false}
        onSubmitLabel={'Update'}
      ></BoatForm>
      {message && (
        <div className="form-group">
          <div className="alert alert-success" role="alert">
            {message}
            <span
              className={'btn btn-close'}
              onClick={() => setMessage('')}
            ></span>
          </div>
        </div>
      )}
    </div>
  );
};

export default BoatDetails;
