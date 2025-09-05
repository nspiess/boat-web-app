import axios from 'axios';
import authHeader from './auth-header';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:3000/';
const BOAT_API = API_URL + 'boat/';

export type Boat = {
  id: number;
  name: string;
  description: string;
};

export const getBoats = async (): Promise<Boat[]> => {
  return [1, 2, 3, 4, 5].map((id) => ({
    id,
    name: `Boat${id}`,
    description: '',
  }));
  return axios
    .get<Boat[]>(BOAT_API, { headers: authHeader() })
    .then((res) => res.data);
};

export const updateBoat = (boat: Boat): Promise<Boat> => {
  return axios
    .put(BOAT_API + boat.id, boat, { headers: authHeader() })
    .then((res) => res.data);
};

export const addBoat = (boat: Boat): Promise<Boat> => {
  return axios
    .post(BOAT_API, boat, { headers: authHeader() })
    .then((res) => res.data);
};

export const deleteBook = async (id: number): Promise<void> => {
  await axios.delete(BOAT_API + id, { headers: authHeader() });
};
