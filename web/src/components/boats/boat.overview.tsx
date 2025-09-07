import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import boatService, { Boat } from '../../services/boat.service';
import { getCurrentUser } from '../../services/auth.service';
import BoatTeaser from './boat.teaser';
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
        <h3>Boat Manager</h3>
        {boats.length ? (
          <div>
            <h5>Boats I know about</h5>
            {boats.map((boat) => (
              <div
                className="card clickable"
                key={boat.id}
                onClick={() => navigate(`/boat/${boat.id}`)}
              >
                <BoatTeaser boat={boat}></BoatTeaser>
                <div className="flex flex-row">
                  <button onClick={() => deleteSelectedBoat(boat.id)}>
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div>
            <h5>I know of no boats</h5>
          </div>
        )}
        <BoatForm onSubmit={saveNewBoat}></BoatForm>
      </header>
    </div>
  );
};

export default BoatOverview;
