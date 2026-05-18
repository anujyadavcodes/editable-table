import { createContext, useContext, useReducer, useEffect } from 'react';
import { generateData } from '../utils/generateData';

const TableContext = createContext(null);

const initialState = {
  rows: [],
  editedRows: {},   // rowId -> { field: value }
  savedSnapshots: {}, // rowId -> original row before edits
  dirtyIds: new Set(),
};

function reducer(state, action) {
  switch (action.type) {
    case 'INIT':
      return { ...state, rows: action.payload };

    case 'START_EDIT': {
      const { id } = action.payload;
      const row = state.rows.find(r => r.id === id);
      return {
        ...state,
        savedSnapshots: {
          ...state.savedSnapshots,
          [id]: { ...row },
        },
        editedRows: {
          ...state.editedRows,
          [id]: { ...row },
        },
        dirtyIds: new Set([...state.dirtyIds, id]),
      };
    }

    case 'UPDATE_FIELD': {
      const { id, field, value } = action.payload;
      return {
        ...state,
        editedRows: {
          ...state.editedRows,
          [id]: { ...state.editedRows[id], [field]: value },
        },
      };
    }

    case 'SAVE_ROW': {
      const { id } = action.payload;
      const updated = state.editedRows[id];
      const newRows = state.rows.map(r => r.id === id ? { ...updated } : r);
      const newDirty = new Set(state.dirtyIds);
      newDirty.delete(id);
      const newEdited = { ...state.editedRows };
      delete newEdited[id];
      const newSnapshots = { ...state.savedSnapshots };
      delete newSnapshots[id];
      return {
        ...state,
        rows: newRows,
        editedRows: newEdited,
        savedSnapshots: newSnapshots,
        dirtyIds: newDirty,
      };
    }

    case 'CANCEL_ROW': {
      const { id } = action.payload;
      const newDirty = new Set(state.dirtyIds);
      newDirty.delete(id);
      const newEdited = { ...state.editedRows };
      delete newEdited[id];
      const newSnapshots = { ...state.savedSnapshots };
      delete newSnapshots[id];
      return { ...state, editedRows: newEdited, savedSnapshots: newSnapshots, dirtyIds: newDirty };
    }

    case 'UNDO_ROW': {
      const { id } = action.payload;
      const snapshot = state.savedSnapshots[id];
      if (!snapshot) return state;
      return {
        ...state,
        editedRows: {
          ...state.editedRows,
          [id]: { ...snapshot },
        },
      };
    }

    default:
      return state;
  }
}

export function TableProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState);

  useEffect(() => {
    const data = generateData(10000);
    dispatch({ type: 'INIT', payload: data });
  }, []);

  // warn before leaving if unsaved changes
  useEffect(() => {
    const handler = (e) => {
      if (state.dirtyIds.size > 0) {
        e.preventDefault();
        e.returnValue = '';
      }
    };
    window.addEventListener('beforeunload', handler);
    return () => window.removeEventListener('beforeunload', handler);
  }, [state.dirtyIds]);

  return (
    <TableContext.Provider value={{ state, dispatch }}>
      {children}
    </TableContext.Provider>
  );
}

export function useTable() {
  return useContext(TableContext);
}
