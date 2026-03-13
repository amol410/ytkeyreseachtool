import { useState, useCallback } from 'react';
import * as serpService from '../services/serpService';

export default function useSerpAnalysis() {
  const [keyword, setKeyword] = useState('');
  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const analyze = useCallback(async (searchKeyword) => {
    const kw = searchKeyword || keyword;
    if (!kw || !kw.trim()) return;

    setLoading(true);
    setError(null);
    try {
      const data = await serpService.analyzeSERP(kw);
      setResults(data);
    } catch (err) {
      setError(err.message || 'Failed to analyze SERP');
      setResults(null);
    } finally {
      setLoading(false);
    }
  }, [keyword]);

  return { keyword, setKeyword, results, loading, error, analyze };
}
