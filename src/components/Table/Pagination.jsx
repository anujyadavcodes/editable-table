import './Pagination.css';

export default function Pagination({ page, totalPages, onPageChange, totalRows, pageSize }) {
  const start = (page - 1) * pageSize + 1;
  const end = Math.min(page * pageSize, totalRows);

  return (
    <div className="pagination">
      <span className="page-info">{start}–{end} of {totalRows.toLocaleString()} rows</span>
      <div className="page-controls">
        <button onClick={() => onPageChange(1)} disabled={page === 1} className="page-btn">«</button>
        <button onClick={() => onPageChange(page - 1)} disabled={page === 1} className="page-btn">‹</button>
        <span className="page-num">Page {page} / {totalPages}</span>
        <button onClick={() => onPageChange(page + 1)} disabled={page === totalPages} className="page-btn">›</button>
        <button onClick={() => onPageChange(totalPages)} disabled={page === totalPages} className="page-btn">»</button>
      </div>
    </div>
  );
}
