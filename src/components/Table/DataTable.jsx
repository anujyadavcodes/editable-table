import { useTable } from '../../context/TableContext';
import { useTableData } from '../../hooks/useTableData';
import { COLUMNS } from '../../utils/columns';
import TableHeader from './TableHeader';
import VirtualTable from './VirtualTable';
import Pagination from './Pagination';
import Toolbar from '../Toolbar';
import TableRow from './TableRow';
import './DataTable.css';

export default function DataTable() {
  const { state } = useTable();
  const {
    filters, sortConfig, viewMode, setViewMode,
    page, setPage, totalPages,
    filteredRows, paginatedRows,
    handleFilterChange, clearFilters,
    handleSort, clearSort,
    PAGE_SIZE,
  } = useTableData(state.rows);

  const hasFilters = Object.values(filters).some(v => v !== '' && v !== undefined);
  const hasSort = sortConfig.length > 0;
  const dirtyCount = state.dirtyIds.size;

  if (state.rows.length === 0) {
    return <div className="loading">Generating 10,000 rows...</div>;
  }

  return (
    <div className="datatable-wrapper">
      <Toolbar
        viewMode={viewMode}
        setViewMode={setViewMode}
        filteredRows={filteredRows}
        clearFilters={clearFilters}
        clearSort={clearSort}
        hasFilters={hasFilters}
        hasSort={hasSort}
        dirtyCount={dirtyCount}
      />

      <div className="table-container">
        <div className="table-scroll-x">
          <TableHeader
            columns={COLUMNS}
            sortConfig={sortConfig}
            filters={filters}
            onSort={handleSort}
            onFilterChange={handleFilterChange}
          />

          {viewMode === 'virtual' ? (
            <VirtualTable
              rows={filteredRows}
              columns={COLUMNS}
              height={520}
            />
          ) : (
            <div className="paginated-rows">
              {paginatedRows.map(row => (
                <TableRow key={row.id} row={row} columns={COLUMNS} />
              ))}
            </div>
          )}
        </div>
      </div>

      {viewMode === 'paginated' && (
        <Pagination
          page={page}
          totalPages={totalPages}
          onPageChange={setPage}
          totalRows={filteredRows.length}
          pageSize={PAGE_SIZE}
        />
      )}

      <div className="table-footer">
        <span>{filteredRows.length.toLocaleString()} of {state.rows.length.toLocaleString()} rows</span>
        {hasFilters && <span className="filter-note">Filters active</span>}
      </div>
    </div>
  );
}
