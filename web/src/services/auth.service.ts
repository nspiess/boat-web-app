import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL + 'auth/';

export const login = async (
  username: string,
  password: string,
): Promise<User> => {
  const response = await axios.post(API_URL + 'login', {
    username,
    password,
  });
  const accessToken = response.data.accessToken;
  if (accessToken) {
    localStorage.setItem('user', JSON.stringify({ accessToken: accessToken }));
  }
  return response.data;
};

export const logout = () => {
  localStorage.removeItem('user');
};

export type User = {
  accessToken: string;
};

export const getCurrentUser = (): User | undefined => {
  const userStr = localStorage.getItem('user');
  if (userStr) return JSON.parse(userStr);

  return undefined;
};
