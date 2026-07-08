import { axiosClient } from '../axiosClient';

export async function getPlans() {
  const response = await axiosClient.get('/billing/plans');
  return response.data;
}
