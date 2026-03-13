import { USE_MOCK } from '../config/api';
import {
  generateKeywordMetrics,
  generateSuggestions,
  generateKeywordClusters,
  generateTrendingKeywords,
} from '../mock';
import api from './api';

const delay = () => new Promise(resolve => setTimeout(resolve, 300 + Math.random() * 500));

export async function searchKeyword(query) {
  if (USE_MOCK) {
    await delay();
    return generateKeywordMetrics(query);
  }
  const { data } = await api.get('/keywords/search', { params: { query } });
  return data;
}

export async function getSuggestions(query, type) {
  if (USE_MOCK) {
    await delay();
    return generateSuggestions(query, type);
  }
  const { data } = await api.get('/keywords/suggestions', { params: { query, type } });
  return data;
}

export async function getDifficulty(query) {
  if (USE_MOCK) {
    await delay();
    const metrics = generateKeywordMetrics(query);
    return {
      keyword: query,
      overall: metrics.difficulty,
      breakdown: {
        competition: metrics.competition,
        searchVolume: metrics.searchVolume,
        cpc: metrics.cpc,
        trend: metrics.trend,
      },
    };
  }
  const { data } = await api.get('/keywords/difficulty', { params: { query } });
  return data;
}

export async function getTrending(category) {
  if (USE_MOCK) {
    await delay();
    return generateTrendingKeywords(category);
  }
  const { data } = await api.get('/keywords/trending', { params: { category } });
  return data;
}

export async function getKeywordClusters(keyword) {
  if (USE_MOCK) {
    await delay();
    return generateKeywordClusters(keyword);
  }
  const { data } = await api.get('/keywords/clusters', { params: { keyword } });
  return data;
}
