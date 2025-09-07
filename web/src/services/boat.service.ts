import axios from 'axios';
import authHeader from './auth-header';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:3000/';
const BOAT_API = API_URL + 'boat/';

export type Boat = {
  id: number;
  name: string;
  description: string;
};

const getBoats = async (): Promise<Boat[]> => {
  const res = await axios.get<Boat[]>(BOAT_API, { headers: authHeader() });
  return res.data;
};

const getBoat = async (id: number): Promise<Boat> => {
  const res = await axios.get<Boat>(BOAT_API + id, { headers: authHeader() });
  return res.data;
};

const updateBoat = async (id: number, boat: Partial<Boat>): Promise<Boat> => {
  const res = await axios.put(BOAT_API + id, boat, {
    headers: authHeader(),
  });
  return res.data;
};

const addBoat = async (boat: Partial<Boat>): Promise<Boat> => {
  const res = await axios.post(BOAT_API, boat, { headers: authHeader() });
  return res.data;
};

const deleteBoat = async (id: number): Promise<void> => {
  await axios.delete(BOAT_API + id, { headers: authHeader() });
};

const service = {
  getBoats,
  getBoat,
  updateBoat,
  addBoat,
  deleteBoat,
};

export default service;
