"use client";

import { useState } from "react";
import useFormSubmit from "@/lib/useFormSubmit";
import useChanged from "@/lib/useChanged";
import ResourceForm from "@/components/ui/ResourceForm";
import FormField from "@/components/ui/FormField";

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
  const changed = useChanged(label);
  const form = useFormSubmit({
    // Same rule as the API: the label is required.
    validate: () => (label.trim() ? {} : { label: "Write what needs doing." }),
    save: () =>
      onSave({
        task_id: taskId,
        label: label.trim(),
        completed: Boolean(initialValues?.completed),
      }),
  });

  return (
    <ResourceForm
      submitLabel={submitLabel}
      cancelHref={cancelHref}
      onSubmit={form.submit}
      submitting={form.submitting}
      message={form.message}
      changed={changed}
    >
      <FormField label="Item" error={form.errors.label}>
        <input
          name="label"
          value={label}
          onChange={(event) => setLabel(event.target.value)}
          aria-invalid={Boolean(form.errors.label)}
        />
      </FormField>
    </ResourceForm>
  );
}
