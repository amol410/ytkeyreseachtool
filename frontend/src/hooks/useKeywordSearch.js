import { useState, useEffect, useCallback } from 'react';
import useDebounce from './useDebounce';
import * as keywordService from '../services/keywordService';

export default function useKeywordSearch() {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState(null);
  const [suggestions, setSuggestions] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const debouncedQuery = useDebounce(query);

  const search = useCallback(async (searchQuery) => {
    const q = searchQuery || debouncedQuery;
    if (!q || !q.trim()) return;

    setLoading(true);
    setError(null);
    try {
      const [keywordResults, keywordSuggestions] = await Promise.all([
        keywordService.searchKeyword(q),
        keywordService.getSuggestions(q),
      ]);
      setResults(keywordResults);
      setSuggestions(keywordSuggestions);
    } catch (err) {
      setError(err.message || 'Failed to search keywords');
      setResults(null);
      setSuggestions([]);
    } finally {
      setLoading(false);
    }
  }, [debouncedQuery]);

  useEffect(() => {
    if (debouncedQuery && debouncedQuery.trim()) {
      search(debouncedQuery);
    }
  }, [debouncedQuery, search]);

  return { query, setQuery, results, suggestions, loading, error, search };
}
