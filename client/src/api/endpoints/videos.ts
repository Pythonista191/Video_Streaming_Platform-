import { axiosClient } from '../axiosClient';

export async function getVideos() {
  const response = await axiosClient.get('/videos');
  return response.data;
}
