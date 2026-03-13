import { USE_MOCK } from '../config/api';
import { generateCompetitorData, generateGapAnalysis } from '../mock';
import api from './api';

const delay = () => new Promise(resolve => setTimeout(resolve, 300 + Math.random() * 500));

export async function analyzeChannel(channelUrl) {
  if (USE_MOCK) {
    await delay();
    return generateCompetitorData(channelUrl);
  }
  const { data } = await api.post('/competitors/analyze-channel', { channelUrl });
  return data;
}

export async function getCompetitors(keyword) {
  if (USE_MOCK) {
    await delay();
    return generateCompetitorData(keyword);
  }
  const { data } = await api.get('/competitors', { params: { keyword } });
  return data;
}

export async function getGapAnalysis(keyword) {
  if (USE_MOCK) {
    await delay();
    return generateGapAnalysis(keyword);
  }
  const { data } = await api.get('/competitors/gap-analysis', { params: { keyword } });
  return data;
}
