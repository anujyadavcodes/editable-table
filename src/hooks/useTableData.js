import { useMemo, useState, useCallback } from 'react';

export function useTableData(rows) {
  const [filters, setFilters] = useState({});
  const [sortConfig, setSortConfig] = useState([]); // [{ key, dir }]
  const [page, setPage] = useState(1);
  const [viewMode, setViewMode] = useState('virtual'); // 'virtual' | 'paginated'
  const PAGE_SIZE = 50;

  const handleFilterChange = useCallback((key, value) => {
    setFilters(prev => ({ ...prev, [key]: value }));
    setPage(1);
  }, []);

  const clearFilters = useCallback(() => {
    setFilters({});
    setPage(1);
  }, []);

  const handleSort = useCallback((key) => {
    setSortConfig(prev => {
      const existing = prev.find(s => s.key === key);
      if (!existing) return [...prev, { key, dir: 'asc' }];
      if (existing.dir === 'asc') return prev.map(s => s.key === key ? { ...s, dir: 'desc' } : s);
      // remove sort for this column
      return prev.filter(s => s.key !== key);
    });
  }, []);

  const clearSort = useCallback(() => setSortConfig([]), []);

  const filteredAndSorted = useMemo(() => {
    let result = [...rows];

    // filter
    Object.entries(filters).forEach(([key, value]) => {
      if (!value && value !== 0) return;
      const str = String(value).toLowerCase().trim();
      if (!str) return;
      result = result.filter(row => {
        const cell = String(row[key]).toLowerCase();
        return cell.includes(str);
      });
    });

    // multi-column sort
    if (sortConfig.length > 0) {
      result.sort((a, b) => {
        for (const { key, dir } of sortConfig) {
          const aVal = a[key];
          const bVal = b[key];
          let cmp = 0;
          if (typeof aVal === 'number' && typeof bVal === 'number') {
            cmp = aVal - bVal;
          } else {
            cmp = String(aVal).localeCompare(String(bVal));
          }
          if (cmp !== 0) return dir === 'asc' ? cmp : -cmp;
        }
        return 0;
      });
    }

    return result;
  }, [rows, filters, sortConfig]);

  const paginatedRows = useMemo(() => {
    const start = (page - 1) * PAGE_SIZE;
    return filteredAndSorted.slice(start, start + PAGE_SIZE);
  }, [filteredAndSorted, page]);

  const totalPages = Math.ceil(filteredAndSorted.length / PAGE_SIZE);

  return {
    filters,
    sortConfig,
    viewMode,
    setViewMode,
    page,
    setPage,
    totalPages,
    filteredRows: filteredAndSorted,
    paginatedRows,
    handleFilterChange,
    clearFilters,
    handleSort,
    clearSort,
    PAGE_SIZE,
  };
}
