"use client";

import { useState } from "react";
import useFormSubmit from "@/lib/useFormSubmit";
import useChanged from "@/lib/useChanged";
import ResourceForm from "@/components/ui/ResourceForm";
import FormField from "@/components/ui/FormField";
import styles from "./MilestoneForm.module.css";

// Same rule as the API's StoreMilestoneRequest: only the title is required.
function validate(values) {
  const errors = {};
  if (!values.title.trim()) errors.title = "Give the milestone a title.";
  return errors;
}

// The fields for creating or editing a milestone. The API stores when it was
// completed (completed_at, a date and time), but people just tick "Completed":
// ticking it sends the current time, unticking clears it, and leaving an
// already-completed milestone ticked keeps its original time.
export default function MilestoneForm({
  projectId,
  initialValues,
  submitLabel,
  cancelHref,
  onSave,
}) {
  const [values, setValues] = useState({
    title: initialValues?.title ?? "",
    description: initialValues?.description ?? "",
    due_date: initialValues?.due_date ?? "",
    completed: Boolean(initialValues?.completed_at),
  });
  const changed = useChanged(values);
  const form = useFormSubmit({
    validate: () => validate(values),
    save: () =>
      onSave({
        project_id: projectId,
        title: values.title.trim(),
        description: values.description.trim() || null,
        due_date: values.due_date || null,
        completed_at: completedAt(),
      }),
  });

  function handleChange(event) {
    const { name, type, checked, value } = event.target;
    setValues({ ...values, [name]: type === "checkbox" ? checked : value });
  }

  function completedAt() {
    if (!values.completed) return null;
    return initialValues?.completed_at ?? new Date().toISOString();
  }

  return (
    <ResourceForm
      submitLabel={submitLabel}
      cancelHref={cancelHref}
      onSubmit={form.submit}
      submitting={form.submitting}
      message={form.message}
      changed={changed}
    >
      <FormField label="Title" error={form.errors.title}>
        <input
          name="title"
          value={values.title}
          onChange={handleChange}
          aria-invalid={Boolean(form.errors.title)}
        />
      </FormField>

      <FormField label="Description (optional)" error={form.errors.description}>
        <textarea
          name="description"
          rows={4}
          value={values.description}
          onChange={handleChange}
        />
      </FormField>

      <FormField label="Due date" error={form.errors.due_date}>
        <input
          type="date"
          name="due_date"
          value={values.due_date}
          onChange={handleChange}
          aria-invalid={Boolean(form.errors.due_date)}
        />
      </FormField>

      {/* A checkbox reads better beside its label than under it, so it
          doesn't use FormField. */}
      <label className={styles.check}>
        <input
          type="checkbox"
          name="completed"
          checked={values.completed}
          onChange={handleChange}
        />
        Completed
      </label>
    </ResourceForm>
  );
}
