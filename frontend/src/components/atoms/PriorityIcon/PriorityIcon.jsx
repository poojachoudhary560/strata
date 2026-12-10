import styles from './PriorityIcon.module.scss';

const PRIORITY_META = {
  HIGHEST: { label: 'Highest', className: 'highest' },
  HIGH: { label: 'High', className: 'high' },
  MEDIUM: { label: 'Medium', className: 'medium' },
  LOW: { label: 'Low', className: 'low' },
  LOWEST: { label: 'Lowest', className: 'lowest' },
};

export function PriorityIcon({ priority = 'MEDIUM', showLabel = false, className = '' }) {
  const meta = PRIORITY_META[priority] || PRIORITY_META.MEDIUM;

  return (
    <span
      className={`${styles.wrapper} ${styles[meta.className]} ${className}`}
      title={`Priority: ${meta.label}`}
      aria-label={`Priority: ${meta.label}`}
    >
      <svg
        className={styles.svg}
        viewBox="0 0 16 16"
        width="16"
        height="16"
        fill="none"
        aria-hidden="true"
      >
        {priority === 'HIGHEST' && (
          <>
            <path
              d="M3.5 8.5L8 4l4.5 4.5"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M3.5 12.5L8 8l4.5 4.5"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </>
        )}
        {priority === 'HIGH' && (
          <path
            d="M3.5 10.5L8 5.5l4.5 5"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        )}
        {priority === 'MEDIUM' && (
          <>
            <path
              d="M3.5 6.5h9"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
            <path
              d="M3.5 10h9"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
          </>
        )}
        {priority === 'LOW' && (
          <path
            d="M3.5 5.5L8 10.5l4.5-5"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        )}
        {priority === 'LOWEST' && (
          <>
            <path
              d="M3.5 3.5L8 8l4.5-4.5"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M3.5 7.5L8 12l4.5-4.5"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </>
        )}
      </svg>
      {showLabel && <span className={styles.label}>{meta.label}</span>}
    </span>
  );
}
