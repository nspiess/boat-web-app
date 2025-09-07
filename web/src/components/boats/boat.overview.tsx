import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import boatService, { Boat } from '../../services/boat.service';
import { getCurrentUser } from '../../services/auth.service';
import BoatForm from './boat.form';

const BoatOverview = () => {
  console.log('boat overview');
  const [boats, setBoats] = useState<Boat[]>([]);
  const [reload, setReload] = useState(0);

  const [currentUser] = useState(getCurrentUser());
  const navigate = useNavigate();

  const handleError = (err: any) => {
    switch (err.status) {
      case 401:
        navigate('/login');
        break;
      default:
        console.error(err);
    }
  };

  const deleteSelectedBoat = (id: number) => {
    boatService
      .deleteBoat(id)
      .then(() => setReload(reload + 1))
      .catch(handleError);
  };

  if (!currentUser) navigate('/login');

  useMemo(() => {
    boatService
      .getBoats()
      .then(setBoats)
      .catch((err) => handleError(err));
  }, [reload]);

  const saveNewBoat = async (boat: Partial<Boat>) =>
    boatService.addBoat(boat).then(() => setReload(reload + 1));

  return (
    <div className="container">
      <header className="jumbotron">
        {boats.length ? (
          <div className={'card-container'}>
            <h5>Known Boats</h5>
            {boats.map((boat) => (
              <div>
                <div key={boat.id} className={'row g-4'}>
                  <div
                    className="card clickable col-md-10"
                    onClick={() => navigate(`/boat/${boat.id}`)}
                  >
                    {boat.name}
                  </div>
                  <div
                    className={'btn btn-close col-md-2'}
                    onClick={() => deleteSelectedBoat(boat.id)}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div>
            <h5>No boats registered</h5>
          </div>
        )}
        <h5>Add a boat</h5>
        <div className={'card-container card'}>
          <BoatForm onSubmit={saveNewBoat} onSubmitLabel={'Add'}></BoatForm>
        </div>
      </header>
    </div>
  );
};

export default BoatOverview;
