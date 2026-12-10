import { Badge } from '../../atoms/Badge/Badge';
import styles from './ColumnHeader.module.scss';

export function ColumnHeader({ title, count, wipLimit, enforceWipLimit = false }) {
  const hasWipLimit = wipLimit !== null && wipLimit !== undefined && wipLimit > 0;
  const isOverWip = enforceWipLimit && hasWipLimit && count > wipLimit;

  return (
    <header className={`${styles.header} ${isOverWip ? styles.overWipHeader : ''}`}>
      <div className={styles.titleGroup}>
        <h3 className={styles.title}>{title}</h3>
        <Badge variant={isOverWip ? 'danger' : 'neutral'} size="xs" shape="pill">
          {count}
        </Badge>
      </div>

      {hasWipLimit && (
        <Badge
          variant={isOverWip ? 'danger' : 'neutral'}
          size="xs"
          title={
            isOverWip
              ? `WIP limit exceeded (${count} of ${wipLimit})`
              : `WIP limit: ${wipLimit}`
          }
        >
          {isOverWip ? `WIP ${count}/${wipLimit}` : `MAX ${wipLimit}`}
        </Badge>
      )}
    </header>
  );
}
