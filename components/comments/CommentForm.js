"use client";

import { useState } from "react";
import ResourceForm from "@/components/ui/ResourceForm";
import FormField from "@/components/ui/FormField";
import { ApiError, describeError } from "@/lib/api";

// The one field for writing or editing a comment. `onSave({ content })` does
// the request; the panel adds who it's on and who wrote it.
export default function CommentForm({
  initialValues,
  submitLabel,
  cancelHref,
  onSave,
}) {
  const [content, setContent] = useState(initialValues?.content ?? "");
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit() {
    setMessage("");
    // Same rule as the API: the content is required.
    if (!content.trim()) {
      setError("Write a comment first.");
      return;
    }
    setError("");

    setSubmitting(true);
    try {
      await onSave({ content: content.trim() });
    } catch (error) {
      setSubmitting(false);
      if (error instanceof ApiError && error.status === 422) {
        setError(error.fieldErrors.content?.[0] ?? error.message);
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
      <FormField label="Comment" error={error}>
        <textarea
          name="content"
          rows={6}
          value={content}
          onChange={(event) => setContent(event.target.value)}
          aria-invalid={Boolean(error)}
        />
      </FormField>
    </ResourceForm>
  );
}
