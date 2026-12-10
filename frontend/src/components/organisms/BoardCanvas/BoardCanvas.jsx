import { useMemo } from 'react';
import {
  selectBoardColumnIssues,
  selectOrderedColumns,
} from '../../../store/selectors';
import { useBoardStore } from '../../../store/useBoardStore';
import { ColumnDropZone } from '../ColumnDropZone/ColumnDropZone';
import { FilterBar } from '../FilterBar/FilterBar';
import styles from './BoardCanvas.module.scss';

export function BoardCanvas({ scope, rules = {} }) {
  const issues = useBoardStore((s) => s.issues);
  const columns = useBoardStore((s) => s.columns);
  const sprints = useBoardStore((s) => s.sprints);
  const filters = useBoardStore((s) => s.uiState.filters);

  const orderedColumns = useMemo(() => selectOrderedColumns(columns), [columns]);

  const columnIssuesMap = useMemo(
    () =>
      selectBoardColumnIssues({
        issues,
        columns,
        sprints,
        filters,
        scope,
      }),
    [issues, columns, sprints, filters, scope]
  );

  const totalVisibleCount = useMemo(() => {
    let count = 0;
    for (const ids of Object.values(columnIssuesMap)) {
      count += ids.length;
    }
    return count;
  }, [columnIssuesMap]);

  return (
    <div className={styles.canvas}>
      <FilterBar totalVisibleCount={totalVisibleCount} />

      <div className={styles.columnsTrack}>
        {orderedColumns.map((column) => (
          <ColumnDropZone
            key={column.id}
            column={column}
            issueIds={columnIssuesMap[column.id] || []}
            enforceWipLimit={Boolean(rules.enforceWipLimit)}
          />
        ))}
      </div>
    </div>
  );
}
