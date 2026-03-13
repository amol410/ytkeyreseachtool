import { USE_MOCK } from '../config/api';
import { generateSerpResults } from '../mock';
import api from './api';

const delay = () => new Promise(resolve => setTimeout(resolve, 300 + Math.random() * 500));

export async function analyzeSERP(keyword) {
  if (USE_MOCK) {
    await delay();
    return generateSerpResults(keyword);
  }
  const { data } = await api.get('/serp/analyze', { params: { keyword } });
  return data;
}
