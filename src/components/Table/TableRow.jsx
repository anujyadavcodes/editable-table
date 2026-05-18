import { useState } from 'react';
import { useTable } from '../../context/TableContext';
import './TableRow.css';

export default function TableRow({ row, columns, style }) {
  const { state, dispatch } = useTable();
  const isEditing = !!state.editedRows[row.id];
  const editData = state.editedRows[row.id] || row;
  const isDirty = state.dirtyIds.has(row.id);

  function startEdit() {
    dispatch({ type: 'START_EDIT', payload: { id: row.id } });
  }

  function handleChange(field, value) {
    dispatch({ type: 'UPDATE_FIELD', payload: { id: row.id, field, value } });
  }

  function save() {
    dispatch({ type: 'SAVE_ROW', payload: { id: row.id } });
  }

  function cancel() {
    dispatch({ type: 'CANCEL_ROW', payload: { id: row.id } });
  }

  function undo() {
    dispatch({ type: 'UNDO_ROW', payload: { id: row.id } });
  }

  return (
    <div
      className={`table-row ${isEditing ? 'editing' : ''} ${isDirty ? 'dirty' : ''}`}
      style={style}
    >
      {columns.map(col => {
        const value = isEditing ? editData[col.key] : row[col.key];

        if (isEditing && col.editable) {
          return (
            <div key={col.key} className="table-cell" style={{ width: col.width, minWidth: col.width }}>
              <input
                className="cell-input"
                type={col.type === 'number' ? 'number' : 'text'}
                value={value ?? ''}
                onChange={e => {
                  const val = col.type === 'number' ? Number(e.target.value) : e.target.value;
                  handleChange(col.key, val);
                }}
              />
            </div>
          );
        }

        return (
          <div key={col.key} className="table-cell" style={{ width: col.width, minWidth: col.width }}>
            <span className="cell-text" title={String(value)}>
              {col.key === 'salary' ? `$${Number(value).toLocaleString()}` : value}
            </span>
          </div>
        );
      })}

      <div className="table-cell actions-col">
        {isEditing ? (
          <>
            <button className="btn btn-save" onClick={save}>Save</button>
            <button className="btn btn-undo" onClick={undo}>Undo</button>
            <button className="btn btn-cancel" onClick={cancel}>Cancel</button>
          </>
        ) : (
          <button className="btn btn-edit" onClick={startEdit}>Edit</button>
        )}
      </div>
    </div>
  );
}
