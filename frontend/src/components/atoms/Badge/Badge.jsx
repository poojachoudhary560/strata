import styles from './Badge.module.scss';

export function Badge({
  children,
  variant = 'neutral',
  size = 'sm',
  shape = 'rounded',
  title,
  className = '',
}) {
  return (
    <span
      className={`${styles.badge} ${styles[variant]} ${styles[size]} ${styles[shape]} ${className}`}
      title={title}
    >
      {children}
    </span>
  );
}
