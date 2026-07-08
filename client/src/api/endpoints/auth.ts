import { axiosClient } from '../axiosClient';

export async function login(payload: { email: string; password: string }) {
  const response = await axiosClient.post('/auth/login', payload);
  return response.data;
}

export async function signup(payload: { email: string; password: string }) {
  const response = await axiosClient.post('/auth/register', payload);
  return response.data;
}
