"use client";

import {
  useId,
  type InputHTMLAttributes,
  type SelectHTMLAttributes,
} from "react";

import { adminInputClass } from "@/lib/admin/input-classes";
import { cn } from "@/lib/cn";

type FieldShellProps = {
  label: string;
  id: string;
  className?: string;
  children: React.ReactNode;
};

function FieldShell({ label, id, className, children }: FieldShellProps) {
  return (
    <div className={cn("block", className)}>
      <label htmlFor={id} className="text-aa-text-muted mb-1 block text-sm">
        {label}
      </label>
      {children}
    </div>
  );
}

type AdminTextInputProps = {
  label: string;
  className?: string;
} & InputHTMLAttributes<HTMLInputElement>;

export function AdminTextInput({
  label,
  className,
  id: idProp,
  ...props
}: AdminTextInputProps) {
  const generatedId = useId();
  const id = idProp ?? generatedId;

  return (
    <FieldShell label={label} id={id} className={className}>
      <input
        id={id}
        aria-label={label}
        className={adminInputClass}
        {...props}
      />
    </FieldShell>
  );
}

type AdminSelectProps = {
  label: string;
  className?: string;
  children: React.ReactNode;
} & SelectHTMLAttributes<HTMLSelectElement>;

export function AdminSelect({
  label,
  className,
  id: idProp,
  children,
  ...props
}: AdminSelectProps) {
  const generatedId = useId();
  const id = idProp ?? generatedId;

  return (
    <FieldShell label={label} id={id} className={className}>
      <select id={id} aria-label={label} className={adminInputClass} {...props}>
        {children}
      </select>
    </FieldShell>
  );
}
