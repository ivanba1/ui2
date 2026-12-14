import React from 'react';
import { useTheme } from '../../theme/useTheme';
import styles from './ThemeToggle.module.css';

export interface ThemeToggleProps {
  className?: string;
  ariaLabel?: string;
}

export function ThemeToggle({
  className = '',
  ariaLabel = 'Переключить тему',
}: ThemeToggleProps) {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === 'dark';

  return (
    <button
      type="button"
      onClick={toggleTheme}
      className={[styles.toggle, className].filter(Boolean).join(' ')}
      aria-label={ariaLabel}
      title={ariaLabel}
    >
      <span aria-hidden="true">{isDark ? '☀️' : '🌙'}</span>
    </button>
  );
}