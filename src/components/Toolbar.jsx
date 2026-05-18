import { useTable } from '../context/TableContext';
import { exportToCSV } from '../utils/exportCsv';
import { COLUMNS } from '../utils/columns';
import './Toolbar.css';

export default function Toolbar({
  viewMode, setViewMode,
  filteredRows,
  clearFilters, clearSort,
  hasFilters, hasSort,
  dirtyCount,
}) {
  const { state } = useTable();

  function handleExport() {
    exportToCSV(filteredRows, COLUMNS, 'employees.csv');
  }

  return (
    <div className="toolbar">
      <div className="toolbar-left">
        <span className="table-title">Employee Table</span>
        {dirtyCount > 0 && (
          <span className="dirty-badge">{dirtyCount} unsaved {dirtyCount === 1 ? 'row' : 'rows'}</span>
        )}
      </div>

      <div className="toolbar-right">
        {hasFilters && (
          <button className="toolbar-btn secondary" onClick={clearFilters}>
            Clear Filters
          </button>
        )}
        {hasSort && (
          <button className="toolbar-btn secondary" onClick={clearSort}>
            Clear Sort
          </button>
        )}
        <div className="view-toggle">
          <button
            className={`toggle-btn ${viewMode === 'virtual' ? 'active' : ''}`}
            onClick={() => setViewMode('virtual')}
          >
            Virtual Scroll
          </button>
          <button
            className={`toggle-btn ${viewMode === 'paginated' ? 'active' : ''}`}
            onClick={() => setViewMode('paginated')}
          >
            Pagination
          </button>
        </div>
        <button className="toolbar-btn primary" onClick={handleExport}>
          Export CSV
        </button>
      </div>
    </div>
  );
}
