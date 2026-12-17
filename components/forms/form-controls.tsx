import type { ComponentProps, ReactNode } from "react";
import { CheckIcon, ChevronDownIcon } from "lucide-react";
import { cn } from "@/lib/utils";

const controlBaseClassName =
  "w-full rounded-lg border border-border bg-background text-base text-foreground transition-colors outline-none placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:pointer-events-none disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20";

const inputClassName = cn(controlBaseClassName, "h-11 px-3.5");
const textareaClassName = cn(
  controlBaseClassName,
  "min-h-28 resize-y px-3.5 py-3 leading-6"
);
const selectClassName = cn(
  controlBaseClassName,
  "h-11 appearance-none pr-10 pl-3.5"
);

function describedBy(id: string, hint?: string, error?: string) {
  const ids = [
    hint ? `${id}-hint` : null,
    error ? `${id}-error` : null,
  ].filter(Boolean);

  return ids.length > 0 ? ids.join(" ") : undefined;
}

type FieldFrameProps = {
  id: string;
  label: string;
  optional?: boolean;
  optionalLabel?: string;
  hint?: string;
  error?: string;
  children: ReactNode;
};

function FieldFrame({
  id,
  label,
  optional,
  optionalLabel,
  hint,
  error,
  children,
}: FieldFrameProps) {
  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-baseline justify-between gap-3">
        <label htmlFor={id} className="text-sm font-medium text-foreground">
          {label}
        </label>
        {optional && optionalLabel && (
          <span className="text-xs text-muted-foreground">{optionalLabel}</span>
        )}
      </div>

      {children}

      {hint && (
        <p id={`${id}-hint`} className="text-xs leading-5 text-muted-foreground">
          {hint}
        </p>
      )}

      {error && (
        <p
          id={`${id}-error`}
          role="alert"
          className="text-xs leading-5 text-destructive"
        >
          {error}
        </p>
      )}
    </div>
  );
}

type TextInputProps = ComponentProps<"input"> & {
  id: string;
  label: string;
  optional?: boolean;
  optionalLabel?: string;
  hint?: string;
  error?: string;
};

export function TextInput({
  id,
  label,
  optional,
  optionalLabel,
  hint,
  error,
  className,
  ...props
}: TextInputProps) {
  return (
    <FieldFrame
      id={id}
      label={label}
      optional={optional}
      optionalLabel={optionalLabel}
      hint={hint}
      error={error}
    >
      <input
        id={id}
        className={cn(inputClassName, className)}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy(id, hint, error)}
        {...props}
      />
    </FieldFrame>
  );
}

type TextAreaProps = ComponentProps<"textarea"> & {
  id: string;
  label: string;
  optional?: boolean;
  optionalLabel?: string;
  hint?: string;
  error?: string;
};

export function TextArea({
  id,
  label,
  optional,
  optionalLabel,
  hint,
  error,
  className,
  ...props
}: TextAreaProps) {
  return (
    <FieldFrame
      id={id}
      label={label}
      optional={optional}
      optionalLabel={optionalLabel}
      hint={hint}
      error={error}
    >
      <textarea
        id={id}
        className={cn(textareaClassName, className)}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy(id, hint, error)}
        {...props}
      />
    </FieldFrame>
  );
}

type SelectInputProps = ComponentProps<"select"> & {
  id: string;
  label: string;
  optional?: boolean;
  optionalLabel?: string;
  hint?: string;
  error?: string;
  children: ReactNode;
};

export function SelectInput({
  id,
  label,
  optional,
  optionalLabel,
  hint,
  error,
  className,
  children,
  ...props
}: SelectInputProps) {
  return (
    <FieldFrame
      id={id}
      label={label}
      optional={optional}
      optionalLabel={optionalLabel}
      hint={hint}
      error={error}
    >
      <div className="relative">
        <select
          id={id}
          className={cn(selectClassName, className)}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy(id, hint, error)}
          {...props}
        >
          {children}
        </select>
        <ChevronDownIcon
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 right-3.5 size-4 -translate-y-1/2 text-muted-foreground"
        />
      </div>
    </FieldFrame>
  );
}

type ChoiceOptionProps = {
  id?: string;
  type: "checkbox" | "radio";
  name: string;
  value: string;
  checked: boolean;
  onChange: ComponentProps<"input">["onChange"];
  label: string;
};

export function ChoiceOption({
  id,
  type,
  name,
  value,
  checked,
  onChange,
  label,
}: ChoiceOptionProps) {
  const isCheckbox = type === "checkbox";

  return (
    <label
      className={cn(
        "flex cursor-pointer items-start gap-3 rounded-lg border border-border bg-background px-4 py-3 text-sm leading-6 text-foreground transition-colors hover:border-foreground/25 has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-ring/50",
        checked ? "border-foreground bg-muted/50" : ""
      )}
    >
      <input
        id={id}
        type={type}
        name={name}
        value={value}
        checked={checked}
        onChange={onChange}
        className="sr-only"
      />
      <span
        aria-hidden="true"
        className={cn(
          "mt-1 flex size-4 shrink-0 items-center justify-center border transition-colors",
          isCheckbox ? "rounded-[4px]" : "rounded-full",
          checked
            ? "border-foreground bg-foreground text-background"
            : "border-foreground/40 bg-background"
        )}
      >
        {checked &&
          (isCheckbox ? (
            <CheckIcon className="size-3" />
          ) : (
            <span className="size-1.5 rounded-full bg-background" />
          ))}
      </span>
      <span>{label}</span>
    </label>
  );
}
