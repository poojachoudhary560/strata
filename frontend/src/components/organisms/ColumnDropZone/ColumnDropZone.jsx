import { ColumnHeader } from '../../molecules/ColumnHeader/ColumnHeader';
import { IssueCard } from '../../molecules/IssueCard/IssueCard';
import styles from './ColumnDropZone.module.scss';

export function ColumnDropZone({ column, issueIds, enforceWipLimit = false }) {
  const hasWipLimit = column.wipLimit !== null && column.wipLimit !== undefined && column.wipLimit > 0;
  const isOverWip = enforceWipLimit && hasWipLimit && issueIds.length > column.wipLimit;

  return (
    <section
      className={`${styles.column} ${isOverWip ? styles.overWip : ''}`}
      aria-label={`${column.title} column`}
    >
      <ColumnHeader
        title={column.title}
        count={issueIds.length}
        wipLimit={column.wipLimit}
        enforceWipLimit={enforceWipLimit}
      />

      <div className={styles.cardList}>
        {issueIds.length === 0 ? (
          <div className={styles.emptyState}>No issues in {column.title}</div>
        ) : (
          issueIds.map((issueId) => <IssueCard key={issueId} issueId={issueId} />)
        )}
      </div>
    </section>
  );
}
