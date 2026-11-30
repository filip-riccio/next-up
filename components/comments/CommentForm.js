"use client";

import { useState } from "react";
import useFormSubmit from "@/lib/useFormSubmit";
import useChanged from "@/lib/useChanged";
import ResourceForm from "@/components/ui/ResourceForm";
import FormField from "@/components/ui/FormField";

// The one field for writing or editing a comment. `onSave({ content })` does
// the request; the panel adds who it's on and who wrote it.
export default function CommentForm({
  initialValues,
  submitLabel,
  cancelHref,
  onSave,
}) {
  const [content, setContent] = useState(initialValues?.content ?? "");
  const changed = useChanged(content);
  const form = useFormSubmit({
    // Same rule as the API: the content is required.
    validate: () =>
      content.trim() ? {} : { content: "Write a comment first." },
    save: () => onSave({ content: content.trim() }),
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
      <FormField label="Comment" error={form.errors.content}>
        <textarea
          name="content"
          rows={6}
          value={content}
          onChange={(event) => setContent(event.target.value)}
          aria-invalid={Boolean(form.errors.content)}
        />
      </FormField>
    </ResourceForm>
  );
}
