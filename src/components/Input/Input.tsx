import React, { useId } from 'react';
import styles from './Input.module.css';

export interface InputProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size'> {
  label?: string;
  helperText?: string;
  error?: string;
  size?: 'sm' | 'md' | 'lg';
  fullWidth?: boolean;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  function Input(
    {
      label,
      helperText,
      error,
      size = 'md',
      fullWidth = false,
      id,
      className = '',
      disabled,
      ...rest
    },
    ref
  ) {
    const autoId = useId();
    const inputId = id ?? `input-${autoId}`;
    const helpId = `${inputId}-help`;
    const hasError = Boolean(error);

    return (
      <div className={[styles.wrapper, fullWidth ? styles.fullWidth : ''].join(' ')}>
        {label && (
          <label htmlFor={inputId} className={styles.label}>
            {label}
          </label>
        )}

        <input
          ref={ref}
          id={inputId}
          className={[
            styles.input,
            styles[size],
            hasError ? styles.inputError : '',
            className,
          ]
            .filter(Boolean)
            .join(' ')}
          disabled={disabled}
          aria-invalid={hasError || undefined}
          aria-describedby={helperText || error ? helpId : undefined}
          {...rest}
        />

        {(helperText || error) && (
          <span
            id={helpId}
            className={[styles.help, hasError ? styles.helpError : '']
              .filter(Boolean)
              .join(' ')}
          >
            {error ?? helperText}
          </span>
        )}
      </div>
    );
  }
);