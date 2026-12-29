import styles from './Button.module.css';

export function Button({ variant = 'quiet', type = 'button', className = '', ...props }) {
  return <button type={type} className={`${styles.button} ${styles[variant]} ${className}`} {...props} />;
}
