import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import BoatRowComponent from './boat.row.component';
import { Boat, getBoats } from '../../services/boat.service';
import { getCurrentUser } from '../../services/auth.service';

const BoatOverview = () => {
  const [boats, setBoats] = useState<Boat[]>([]);

  const [loading, setLoading] = useState(true);
  const [currentUser] = useState(getCurrentUser());
  const navigate = useNavigate();

  useEffect(() => {
    getBoats()
      .then((boats) => {
        setBoats(boats);
        setLoading(false);
      })
      .catch(console.error);
  }, []);

  useEffect(() => {
    if (!currentUser) navigate('/login');
  }, [currentUser, navigate]);

  return (
    <div className="container">
      <header className="jumbotron">
        <h3>Boat Manager</h3>
        {loading ? (
          <div>Loading...</div>
        ) : boats ? (
          boats.map((boat) => (
            <BoatRowComponent
              boat={boat}
              onShowDetails={() => navigate(`/boat/${boat.id}`)}
              key={boat.id}
            ></BoatRowComponent>
          ))
        ) : (
          <div>I know no boats yet</div>
        )}
      </header>
    </div>
  );
};

export default BoatOverview;
