import './TableHeader.css';

export default function TableHeader({ columns, sortConfig, filters, onSort, onFilterChange }) {
  function getSortIndicator(key) {
    const s = sortConfig.find(s => s.key === key);
    if (!s) return <span className="sort-icon inactive">↕</span>;
    return <span className="sort-icon active">{s.dir === 'asc' ? '↑' : '↓'}</span>;
  }

  function getSortPriority(key) {
    const idx = sortConfig.findIndex(s => s.key === key);
    return idx >= 0 ? idx + 1 : null;
  }

  return (
    <div className="table-header">
      {/* Sort row */}
      <div className="header-row sort-row">
        {columns.map(col => (
          <div
            key={col.key}
            className="header-cell"
            style={{ width: col.width, minWidth: col.width }}
            onClick={() => onSort(col.key)}
            title={`Sort by ${col.label}`}
          >
            <span className="col-label">{col.label}</span>
            {getSortIndicator(col.key)}
            {getSortPriority(col.key) && (
              <span className="sort-priority">{getSortPriority(col.key)}</span>
            )}
          </div>
        ))}
        {/* actions column placeholder */}
        <div className="header-cell actions-col" />
      </div>

      {/* Filter row */}
      <div className="header-row filter-row">
        {columns.map(col => (
          <div key={col.key} className="header-cell" style={{ width: col.width, minWidth: col.width }}>
            <input
              className="filter-input"
              type={col.type === 'number' ? 'number' : 'text'}
              placeholder={`Filter...`}
              value={filters[col.key] || ''}
              onChange={e => onFilterChange(col.key, e.target.value)}
            />
          </div>
        ))}
        <div className="header-cell actions-col" />
      </div>
    </div>
  );
}
