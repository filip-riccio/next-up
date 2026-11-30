"use client";

import { useState } from "react";
import useFormSubmit from "@/lib/useFormSubmit";
import useChanged from "@/lib/useChanged";
import ResourceForm from "@/components/ui/ResourceForm";
import FormField from "@/components/ui/FormField";

// Same rules as the API's StoreProjectRequest / UpdateProjectRequest.
function validate(values) {
  const errors = {};
  if (!values.name.trim()) errors.name = "Give the project a name.";
  if (!values.description.trim())
    errors.description = "Add a short description.";
  return errors;
}

// The fields for creating or editing a project. `onSave(values)` does the
// actual request (create or update) and whatever comes after; if it throws,
// the errors are shown here and the form stays open.
export default function ProjectForm({
  initialValues,
  submitLabel,
  cancelHref,
  onSave,
}) {
  const [values, setValues] = useState({
    name: initialValues?.name ?? "",
    description: initialValues?.description ?? "",
  });
  const changed = useChanged(values);
  const form = useFormSubmit({
    validate: () => validate(values),
    save: () =>
      onSave({
        name: values.name.trim(),
        description: values.description.trim(),
      }),
  });

  // One handler for both fields, using each input's name.
  function handleChange(event) {
    setValues({ ...values, [event.target.name]: event.target.value });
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
      <FormField label="Project name" error={form.errors.name}>
        <input
          name="name"
          value={values.name}
          onChange={handleChange}
          aria-invalid={Boolean(form.errors.name)}
        />
      </FormField>

      <FormField label="Description" error={form.errors.description}>
        <textarea
          name="description"
          rows={8}
          value={values.description}
          onChange={handleChange}
          aria-invalid={Boolean(form.errors.description)}
        />
      </FormField>
    </ResourceForm>
  );
}
