import { axiosClient } from '../axiosClient';

export async function getCatalog() {
  const response = await axiosClient.get('/catalog');
  return response.data;
}
