import styles from './Avatar.module.scss';

const AVATAR_COLORS = [
  '#0c66e4',
  '#22a06b',
  '#8f44ad',
  '#d97008',
  '#0093b8',
  '#c9372c',
  '#5e4db2',
];

function getInitials(name) {
  if (!name) return '?';
  const parts = name.trim().split(/\s+/);
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

function getColorForName(name) {
  if (!name) return '#8590a2';
  let hash = 0;
  for (let i = 0; i < name.length; i += 1) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash);
  }
  return AVATAR_COLORS[Math.abs(hash) % AVATAR_COLORS.length];
}

export function Avatar({ name, src, size = 'md', active = false, title, className = '' }) {
  const initials = getInitials(name);
  const bgColor = getColorForName(name);
  const label = title || name || 'Unassigned';

  return (
    <span
      className={`${styles.avatar} ${styles[size]} ${active ? styles.active : ''} ${
        !name ? styles.unassigned : ''
      } ${className}`}
      style={!src ? { backgroundColor: bgColor } : undefined}
      title={label}
      aria-label={label}
    >
      {src ? (
        <img src={src} alt={label} className={styles.image} />
      ) : (
        <span className={styles.initials}>{initials}</span>
      )}
    </span>
  );
}
