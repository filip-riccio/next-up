"use client";

import { useState } from "react";
import ResourceForm from "@/components/ui/ResourceForm";
import FormField from "@/components/ui/FormField";
import { ApiError, describeError } from "@/lib/api";

// Same rules as the API's StoreProjectRequest / UpdateProjectRequest.
function validate(values) {
  const errors = {};
  if (!values.name.trim()) errors.name = "Give the project a name.";
  if (!values.description.trim()) errors.description = "Add a short description.";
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
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);

  // One handler for both fields, using each input's name.
  function handleChange(event) {
    setValues({ ...values, [event.target.name]: event.target.value });
  }

  async function handleSubmit() {
    setMessage("");
    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    setSubmitting(true);
    try {
      await onSave({
        name: values.name.trim(),
        description: values.description.trim(),
      });
    } catch (error) {
      setSubmitting(false);
      if (error instanceof ApiError && error.status === 422) {
        // Laravel sends { field: ["message", ...] }; show the first of each.
        const apiErrors = {};
        for (const [field, messages] of Object.entries(error.fieldErrors)) {
          apiErrors[field] = messages[0];
        }
        setErrors(apiErrors);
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
      <FormField label="Project name" error={errors.name}>
        <input
          name="name"
          value={values.name}
          onChange={handleChange}
          aria-invalid={Boolean(errors.name)}
        />
      </FormField>

      <FormField label="Description" error={errors.description}>
        <textarea
          name="description"
          rows={8}
          value={values.description}
          onChange={handleChange}
          aria-invalid={Boolean(errors.description)}
        />
      </FormField>
    </ResourceForm>
  );
}
