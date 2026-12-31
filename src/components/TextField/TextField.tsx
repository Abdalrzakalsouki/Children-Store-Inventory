import { type ComponentProps, useId } from 'react'
import styles from './TextField.module.css'

type TextFieldProps = ComponentProps<'input'> & {
  label: string
  suffix?: string
  helper?: string
  /** Replaces the helper text and marks the input as invalid. */
  error?: string
}

export function TextField({ label, suffix, helper, error, ...props }: TextFieldProps) {
  const id = useId()
  const message = error ?? helper
  return (
    <div className={styles.field}>
      <label className={styles.label} htmlFor={id}>
        {label}
      </label>
      <div className={styles.control}>
        <input
          id={id}
          className={styles.input}
          aria-invalid={error ? true : undefined}
          aria-describedby={message ? `${id}-message` : undefined}
          {...props}
        />
        {suffix && <span className={styles.suffix}>{suffix}</span>}
      </div>
      {message && (
        // The key makes the error a new element, so screen readers announce it.
        <p
          key={error ? 'error' : 'helper'}
          id={`${id}-message`}
          role={error ? 'alert' : undefined}
          className={error ? styles.error : styles.helper}
        >
          {message}
        </p>
      )}
    </div>
  )
}
