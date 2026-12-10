import styles from './IssueTypeIcon.module.scss';

const TYPE_META = {
  STORY: { label: 'Story', className: 'story' },
  TASK: { label: 'Task', className: 'task' },
  BUG: { label: 'Bug', className: 'bug' },
  SUBTASK: { label: 'Sub-task', className: 'subtask' },
};

export function IssueTypeIcon({ type = 'TASK', showLabel = false, className = '' }) {
  const meta = TYPE_META[type] || TYPE_META.TASK;

  return (
    <span
      className={`${styles.wrapper} ${className}`}
      title={`Type: ${meta.label}`}
      aria-label={`Type: ${meta.label}`}
    >
      <span className={`${styles.iconBox} ${styles[meta.className]}`}>
        <svg viewBox="0 0 16 16" width="12" height="12" fill="none" aria-hidden="true">
          {type === 'STORY' && (
            <path
              d="M4.5 2.5h7a.5.5 0 01.5.5v10.5l-4-2.4-4 2.4V3a.5.5 0 01.5-.5z"
              fill="#ffffff"
            />
          )}
          {type === 'TASK' && (
            <path
              d="M4 8.2l2.6 2.6L12 5.2"
              stroke="#ffffff"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          )}
          {type === 'BUG' && <circle cx="8" cy="8" r="3.5" fill="#ffffff" />}
          {type === 'SUBTASK' && (
            <>
              <rect x="3" y="3" width="4.5" height="4.5" rx="1" fill="#ffffff" />
              <rect x="8.5" y="8.5" width="4.5" height="4.5" rx="1" fill="#ffffff" />
              <path
                d="M5.25 7.5v3.25h3.25"
                stroke="#ffffff"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </>
          )}
        </svg>
      </span>
      {showLabel && <span className={styles.label}>{meta.label}</span>}
    </span>
  );
}
