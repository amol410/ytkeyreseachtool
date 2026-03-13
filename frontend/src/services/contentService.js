import { USE_MOCK } from '../config/api';
import {
  generateContentIdeas,
  generateTags,
  generateDescriptionTemplate,
  generateUploadRecommendations,
} from '../mock';
import api from './api';

const delay = () => new Promise(resolve => setTimeout(resolve, 300 + Math.random() * 500));

export async function getContentIdeas(keyword) {
  if (USE_MOCK) {
    await delay();
    return generateContentIdeas(keyword);
  }
  const { data } = await api.get('/content/ideas', { params: { keyword } });
  return data;
}

export async function getTags(keyword) {
  if (USE_MOCK) {
    await delay();
    return generateTags(keyword);
  }
  const { data } = await api.get('/content/tags', { params: { keyword } });
  return data;
}

export async function getDescriptionTemplate(keyword) {
  if (USE_MOCK) {
    await delay();
    return generateDescriptionTemplate(keyword);
  }
  const { data } = await api.get('/content/description-template', { params: { keyword } });
  return data;
}

export async function getUploadRecommendations(keyword) {
  if (USE_MOCK) {
    await delay();
    return generateUploadRecommendations(keyword);
  }
  const { data } = await api.get('/content/upload-recommendations', { params: { keyword } });
  return data;
}
