"use client";

import { useRouter } from "next/navigation";
import { FormEvent, useId, useState } from "react";
import type { FieldErrors } from "@/lib/work-orders/schema";
import {
  PRIORITIES,
  STATUSES,
  type WorkOrder,
  type WorkOrderPriority,
  type WorkOrderStatus,
} from "@/lib/work-orders/types";

type WorkOrderFormValues = {
  title: string;
  description: string;
  priority: WorkOrderPriority;
  status?: WorkOrderStatus;
};

type WorkOrderFormProps = {
  mode: "create" | "edit";
  initialValues?: WorkOrder;
};

type ApiErrorBody = {
  message?: string;
  errors?: FieldErrors;
};

const defaultValues: WorkOrderFormValues = {
  title: "",
  description: "",
  priority: "Medium",
};

export function WorkOrderForm({ mode, initialValues }: WorkOrderFormProps) {
  const router = useRouter();
  const formId = useId();
  const [values, setValues] = useState<WorkOrderFormValues>(
    initialValues
      ? {
          title: initialValues.title,
          description: initialValues.description,
          priority: initialValues.priority,
          status: initialValues.status,
        }
      : defaultValues,
  );
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsSubmitting(true);
    setFieldErrors({});
    setFormError(null);

    const payload =
      mode === "create"
        ? {
            title: values.title,
            description: values.description,
            priority: values.priority,
          }
        : values;

    const url =
      mode === "create"
        ? "/api/work-orders"
        : `/api/work-orders/${initialValues?.id}`;

    const response = await fetch(url, {
      method: mode === "create" ? "POST" : "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      const body = (await response.json().catch(() => ({}))) as ApiErrorBody;
      setFieldErrors(body.errors ?? {});
      setFormError(body.message ?? "Something went wrong. Try again.");
      setIsSubmitting(false);
      return;
    }

    const order = (await response.json()) as WorkOrder;
    router.push(`/work-orders/${order.id}`);
    router.refresh();
  }

  return (
    <form
      id={formId}
      onSubmit={handleSubmit}
      noValidate
      className="space-y-5 rounded-lg border border-zinc-200 bg-white p-6 shadow-sm"
    >
      {formError ? (
        <p role="alert" className="rounded-md bg-rose-50 px-3 py-2 text-sm text-rose-800">
          {formError}
        </p>
      ) : null}

      <Field
        id={`${formId}-title`}
        label="Title"
        error={fieldErrors.title}
      >
        <input
          id={`${formId}-title`}
          name="title"
          type="text"
          required
          value={values.title}
          onChange={(event) =>
            setValues((current) => ({ ...current, title: event.target.value }))
          }
          className={inputClass(!!fieldErrors.title)}
          aria-invalid={!!fieldErrors.title}
          aria-describedby={fieldErrors.title ? `${formId}-title-error` : undefined}
        />
      </Field>

      <Field
        id={`${formId}-description`}
        label="Description"
        error={fieldErrors.description}
      >
        <textarea
          id={`${formId}-description`}
          name="description"
          rows={6}
          value={values.description}
          onChange={(event) =>
            setValues((current) => ({
              ...current,
              description: event.target.value,
            }))
          }
          className={inputClass(!!fieldErrors.description)}
          aria-invalid={!!fieldErrors.description}
          aria-describedby={
            fieldErrors.description ? `${formId}-description-error` : undefined
          }
        />
      </Field>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field
          id={`${formId}-priority`}
          label="Priority"
          error={fieldErrors.priority}
        >
          <select
            id={`${formId}-priority`}
            name="priority"
            value={values.priority}
            onChange={(event) =>
              setValues((current) => ({
                ...current,
                priority: event.target.value as WorkOrderPriority,
              }))
            }
            className={inputClass(!!fieldErrors.priority)}
          >
            {PRIORITIES.map((priority) => (
              <option key={priority} value={priority}>
                {priority}
              </option>
            ))}
          </select>
        </Field>

        {mode === "edit" ? (
          <Field
            id={`${formId}-status`}
            label="Status"
            error={fieldErrors.status}
          >
            <select
              id={`${formId}-status`}
              name="status"
              value={values.status}
              onChange={(event) =>
                setValues((current) => ({
                  ...current,
                  status: event.target.value as WorkOrderStatus,
                }))
              }
              className={inputClass(!!fieldErrors.status)}
            >
              {STATUSES.map((status) => (
                <option key={status} value={status}>
                  {status}
                </option>
              ))}
            </select>
          </Field>
        ) : null}
      </div>

      <div className="flex flex-wrap gap-3 pt-2">
        <button
          type="submit"
          disabled={isSubmitting}
          className="rounded-md bg-zinc-900 px-4 py-2 text-sm font-medium text-white hover:bg-zinc-800 disabled:opacity-60"
        >
          {isSubmitting ? "Saving…" : mode === "create" ? "Create order" : "Save changes"}
        </button>
        <button
          type="button"
          onClick={() => router.back()}
          className="rounded-md border border-zinc-300 bg-white px-4 py-2 text-sm font-medium text-zinc-700 hover:bg-zinc-50"
        >
          Cancel
        </button>
      </div>
    </form>
  );
}

type FieldProps = {
  id: string;
  label: string;
  error?: string;
  children: React.ReactNode;
};

function Field({ id, label, error, children }: FieldProps) {
  return (
    <div className="space-y-1">
      <label htmlFor={id} className="block text-sm font-medium text-zinc-700">
        {label}
      </label>
      {children}
      {error ? (
        <p id={`${id}-error`} className="text-sm text-rose-700">
          {error}
        </p>
      ) : null}
    </div>
  );
}

function inputClass(hasError: boolean): string {
  return [
    "w-full rounded-md border bg-white px-3 py-2 text-zinc-900 shadow-sm",
    hasError ? "border-rose-400" : "border-zinc-300",
  ].join(" ");
}
