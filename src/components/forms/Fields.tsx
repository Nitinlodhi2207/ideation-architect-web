import type { ComponentPropsWithoutRef, ReactNode } from 'react'

import { Icon } from '@/components/ui/Icon'
import { cn } from '@/lib/cn'

/**
 * Form field primitives (docs/DESIGN_SYSTEM.md §7). No hooks, so they render
 * in Server and Client Components alike.
 *
 * Conventions (GOV.UK-style, clear for non-technical visitors):
 *   - Every field has a visible label. Placeholders are never the only label.
 *   - Optional fields say "(optional)"; required fields carry `required`.
 *   - Hints and errors are linked with aria-describedby; errors set aria-invalid.
 *   - 48px controls and a 16px font, so iOS does not zoom when a field is focused.
 */

interface FieldBaseProps {
  id: string
  label: string
  hint?: string
  error?: string
  optional?: boolean
}

function describedBy(id: string, hint?: string, error?: string) {
  return [hint ? `${id}-hint` : null, error ? `${id}-error` : null].filter(Boolean).join(' ') || undefined
}

function FieldShell({ id, label, hint, error, optional, children }: FieldBaseProps & { children: ReactNode }) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="text-[0.9375rem] font-medium text-ink">
        {label}
        {optional ? <span className="font-normal text-muted"> (optional)</span> : null}
      </label>
      {hint ? (
        <p id={`${id}-hint`} className="-mt-1 text-sm text-muted">
          {hint}
        </p>
      ) : null}
      {children}
      {error ? (
        <p id={`${id}-error`} className="flex items-start gap-1.5 text-sm text-error">
          <Icon name="alert" className="mt-px size-[1.125rem]" />
          <span>{error}</span>
        </p>
      ) : null}
    </div>
  )
}

const controlClasses = cn(
  'block w-full rounded-xs border border-subtle bg-paper px-4 text-base text-ink',
  'placeholder:text-placeholder transition-colors duration-200',
  'hover:border-ink-soft focus:border-ink',
  'aria-invalid:border-error aria-invalid:bg-error-soft/40',
  'disabled:cursor-not-allowed disabled:opacity-60',
)

type TextFieldProps = FieldBaseProps & Omit<ComponentPropsWithoutRef<'input'>, 'id'>

export function TextField({ id, label, hint, error, optional, className, ...input }: TextFieldProps) {
  return (
    <FieldShell id={id} label={label} hint={hint} error={error} optional={optional}>
      <input
        id={id}
        name={input.name ?? id}
        required={!optional}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy(id, hint, error)}
        className={cn(controlClasses, 'h-12', className)}
        {...input}
      />
    </FieldShell>
  )
}

type TextAreaFieldProps = FieldBaseProps & Omit<ComponentPropsWithoutRef<'textarea'>, 'id'>

export function TextAreaField({ id, label, hint, error, optional, className, rows = 5, ...textarea }: TextAreaFieldProps) {
  return (
    <FieldShell id={id} label={label} hint={hint} error={error} optional={optional}>
      <textarea
        id={id}
        name={textarea.name ?? id}
        rows={rows}
        required={!optional}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy(id, hint, error)}
        className={cn(controlClasses, 'min-h-32 resize-y py-3 leading-relaxed', className)}
        {...textarea}
      />
    </FieldShell>
  )
}

export interface SelectOption {
  value: string
  label: string
}

type SelectFieldProps = FieldBaseProps &
  Omit<ComponentPropsWithoutRef<'select'>, 'id' | 'children'> & {
    options: SelectOption[]
    /** First, empty choice, e.g. "Select a service". */
    placeholderOption?: string
  }

export function SelectField({
  id,
  label,
  hint,
  error,
  optional,
  options,
  placeholderOption,
  className,
  defaultValue,
  ...select
}: SelectFieldProps) {
  return (
    <FieldShell id={id} label={label} hint={hint} error={error} optional={optional}>
      <div className="relative">
        <select
          id={id}
          name={select.name ?? id}
          required={!optional}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy(id, hint, error)}
          className={cn(controlClasses, 'h-12 appearance-none pr-11', className)}
          defaultValue={defaultValue ?? (placeholderOption && select.value === undefined ? '' : undefined)}
          {...select}
        >
          {placeholderOption ? (
            <option value="" disabled={!optional}>
              {placeholderOption}
            </option>
          ) : null}
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        <Icon
          name="chevron-down"
          className="pointer-events-none absolute top-1/2 right-4 size-[1.125rem] -translate-y-1/2 text-muted"
        />
      </div>
    </FieldShell>
  )
}
