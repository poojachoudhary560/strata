import { useMemo } from 'react';
import { BOARD_SCOPES, filterIssuesByScope } from '../../../store/selectors';
import { useBoardStore } from '../../../store/useBoardStore';
import { Badge } from '../../atoms/Badge/Badge';
import { BoardCanvas } from '../../organisms/BoardCanvas/BoardCanvas';
import styles from './KanbanBoardTemplate.module.scss';

const KANBAN_RULES = {
  enforceWipLimit: true,
};

export function KanbanBoardTemplate() {
  const issues = useBoardStore((s) => s.issues);
  const columns = useBoardStore((s) => s.columns);

  const { totalIssues, wipCount, hasWipWarning } = useMemo(() => {
    const scoped = filterIssuesByScope(issues, BOARD_SCOPES.ALL_NON_ARCHIVED, null);
    const countsByCol = {};
    let wip = 0;

    for (const issue of scoped) {
      countsByCol[issue.columnId] = (countsByCol[issue.columnId] || 0) + 1;
      if (issue.columnId === 'col-in-progress' || issue.columnId === 'col-in-review') {
        wip += 1;
      }
    }

    let warning = false;
    for (const col of Object.values(columns)) {
      if (col.wipLimit && (countsByCol[col.id] || 0) > col.wipLimit) {
        warning = true;
        break;
      }
    }

    return {
      totalIssues: scoped.length,
      wipCount: wip,
      hasWipWarning: warning,
    };
  }, [issues, columns]);

  return (
    <div className={styles.template}>
      <header className={styles.boardHeader}>
        <div className={styles.titleBlock}>
          <div className={styles.eyebrow}>Continuous Flow</div>
          <h1 className={styles.title}>Engineering Kanban Board</h1>
        </div>

        <div className={styles.flowMetrics}>
          <div className={styles.metricPill}>
            <span className={styles.metricLabel}>Total Issues</span>
            <Badge variant="neutral" size="sm">
              {totalIssues}
            </Badge>
          </div>

          <div className={styles.metricPill}>
            <span className={styles.metricLabel}>Active WIP</span>
            <Badge variant={hasWipWarning ? 'danger' : 'primary'} size="sm">
              {wipCount}
            </Badge>
          </div>

          {hasWipWarning && (
            <Badge variant="danger" size="sm">
              WIP Limit Exceeded
            </Badge>
          )}
        </div>
      </header>

      <BoardCanvas scope={BOARD_SCOPES.ALL_NON_ARCHIVED} rules={KANBAN_RULES} />
    </div>
  );
}
