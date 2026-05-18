import { TableProvider } from './context/TableContext';
import DataTable from './components/Table/DataTable';
import './App.css';

export default function App() {
  return (
    <TableProvider>
      <div className="app">
        <DataTable />
      </div>
    </TableProvider>
  );
}
