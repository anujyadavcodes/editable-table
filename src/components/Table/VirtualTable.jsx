import { List } from 'react-window';
import TableRow from './TableRow';

const ROW_HEIGHT = 40;

export default function VirtualTable({
  rows,
  columns,
  height = 500,
}) {
  const totalWidth =
    columns.reduce((sum, c) => sum + c.width, 0) + 160;

  return (
    <List
      rowComponent={Row}
      rowCount={rows.length}
      rowHeight={ROW_HEIGHT}
      rowProps={{
        rows,
        columns,
        totalWidth,
      }}
      style={{
        height,
        width: "100%",
      }}
    />
  );
}

function Row({ index, style, rows, columns, totalWidth }) {
  const row = rows[index];

  return (
    <TableRow
      row={row}
      columns={columns}
      style={{
        ...style,
        width: totalWidth,
      }}
    />
  );
}