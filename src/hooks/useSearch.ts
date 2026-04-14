import { useState, useEffect, useMemo } from 'react';

function useSearch<T>(items: T[], searchFields: (keyof T)[], delay: number = 300) {
  const [query, setQuery] = useState('');
  const [debouncedQuery, setDebouncedQuery] = useState('');

  useEffect(() => {
    const timer = setTimeout(() => setDebouncedQuery(query), delay);
    return () => clearTimeout(timer);
  }, [query, delay]);

  const filtered = useMemo(() => {
    if (!debouncedQuery.trim()) return items;
    const lower = debouncedQuery.toLowerCase();
    return items.filter((item) =>
      searchFields.some((field) =>
        String(item[field]).toLowerCase().includes(lower)
      )
    );
  }, [items, debouncedQuery, searchFields]);

  return { query, setQuery, filtered, isSearching: query !== debouncedQuery };
}

export default useSearch;
