import styles from './Input.module.scss';

export function Input({
  value,
  onChange,
  placeholder = '',
  icon = null,
  onClear = null,
  type = 'text',
  className = '',
  ariaLabel,
  ...rest
}) {
  return (
    <div className={`${styles.wrapper} ${className}`}>
      {icon && <span className={styles.icon}>{icon}</span>}
      <input
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        aria-label={ariaLabel || placeholder}
        className={`${styles.input} ${icon ? styles.withIcon : ''} ${
          onClear && value ? styles.withClear : ''
        }`}
        {...rest}
      />
      {onClear && value && (
        <button
          type="button"
          className={styles.clearBtn}
          onClick={onClear}
          aria-label="Clear input"
          title="Clear"
        >
          ×
        </button>
      )}
    </div>
  );
}
