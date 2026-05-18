export function exportToCSV(rows, columns, filename = 'table-export.csv') {
  const headers = columns.map(c => c.label).join(',');
  const csvRows = rows.map(row =>
    columns.map(c => {
      const val = row[c.key];
      // wrap in quotes if value contains comma
      return typeof val === 'string' && val.includes(',') ? `"${val}"` : val;
    }).join(',')
  );
  const csv = [headers, ...csvRows].join('\n');
  const blob = new Blob([csv], { type: 'text/csv' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}
