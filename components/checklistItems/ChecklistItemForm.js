"use client";

import { useState } from "react";
import ResourceForm from "@/components/ui/ResourceForm";
import FormField from "@/components/ui/FormField";
import { ApiError, describeError } from "@/lib/api";

// The one field for adding or editing a checklist item. Ticking it done
// happens on the row itself, so `completed` is passed through unchanged.
export default function ChecklistItemForm({
  taskId,
  initialValues,
  submitLabel,
  cancelHref,
  onSave,
}) {
  const [label, setLabel] = useState(initialValues?.label ?? "");
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit() {
    setMessage("");
    // Same rule as the API: the label is required.
    if (!label.trim()) {
      setError("Write what needs doing.");
      return;
    }
    setError("");

    setSubmitting(true);
    try {
      await onSave({
        task_id: taskId,
        label: label.trim(),
        completed: Boolean(initialValues?.completed),
      });
    } catch (error) {
      setSubmitting(false);
      if (error instanceof ApiError && error.status === 422) {
        setError(error.fieldErrors.label?.[0] ?? error.message);
      } else {
        setMessage(describeError(error));
      }
    }
  }

  return (
    <ResourceForm
      submitLabel={submitLabel}
      cancelHref={cancelHref}
      onSubmit={handleSubmit}
      submitting={submitting}
      message={message}
    >
      <FormField label="Item" error={error}>
        <input
          name="label"
          value={label}
          onChange={(event) => setLabel(event.target.value)}
          aria-invalid={Boolean(error)}
        />
      </FormField>
    </ResourceForm>
  );
}
