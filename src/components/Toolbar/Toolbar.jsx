import React from 'react'
import styles from './Toolbar.module.css'

export function Toolbar({
  totalRows,
  totalFiltered,
  dirtyCount,
  hasActiveFilters,
  viewMode,
  onSetViewMode,
  onClearFilters,
  onExport,
}) {
  return (
    <div className={styles.toolbar}>
      {/* Left: title + stats */}
      <div className={styles.left}>
        <h1 className={styles.title}>DataGrid</h1>
        <div className={styles.stats}>
          <span className={styles.stat}>
            <span className={styles.statNum}>{totalFiltered.toLocaleString()}</span>
            <span className={styles.statLabel}> / {totalRows.toLocaleString()} rows</span>
          </span>
          {dirtyCount > 0 && (
            <span className={`${styles.stat} ${styles.statDirty}`}>
              <span className={styles.dot} />
              {dirtyCount} unsaved
            </span>
          )}
        </div>
      </div>

      {/* Right: controls */}
      <div className={styles.right}>
        {hasActiveFilters && (
          <button className={styles.btnClear} onClick={onClearFilters}>
            ✕ Clear filters
          </button>
        )}

        <div className={styles.modeToggle} role="group" aria-label="View mode">
          <button
            className={`${styles.modeBtn} ${viewMode === 'virtual' ? styles.modeBtnActive : ''}`}
            onClick={() => onSetViewMode('virtual')}
            title="Virtual scroll - all rows rendered on demand"
          >
            ⚡ Virtual
          </button>
          <button
            className={`${styles.modeBtn} ${viewMode === 'paginated' ? styles.modeBtnActive : ''}`}
            onClick={() => onSetViewMode('paginated')}
            title="Paginated - 50 rows per page"
          >
            ◫ Paginated
          </button>
        </div>

        <button className={styles.btnExport} onClick={onExport}>
          ↓ Export CSV
        </button>
      </div>
    </div>
  )
}
