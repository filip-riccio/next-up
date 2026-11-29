"use client";

import { useState } from "react";
import { ApiError, describeError } from "@/lib/api";

// The submit side every create/edit form shares: run the form's own checks,
// show "Saving…" while the request runs, and turn whatever goes wrong into
// messages. A 422 from the API (Laravel's validation) becomes an error under
// each field; anything else becomes one message for the whole form.
//
//   const form = useFormSubmit({
//     validate: () => validate(values),  // { field: "message" }, {} if fine
//     save: () => onSave(values),        // the request; throws on failure
//   });
//   <ResourceForm onSubmit={form.submit} submitting={form.submitting}
//                 message={form.message} ...>
//   <FormField error={form.errors.name} ...>
//
// If `save` succeeds the button stays on "Saving…": the page is already
// moving away from the form.
export default function useFormSubmit({ validate, save }) {
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function submit() {
    setMessage("");
    const found = validate();
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    setSubmitting(true);
    try {
      await save();
    } catch (error) {
      setSubmitting(false);
      if (error instanceof ApiError && error.status === 422) {
        // Laravel sends { field: ["message", ...] }; show the first of each.
        const apiErrors = {};
        for (const [field, messages] of Object.entries(error.fieldErrors)) {
          apiErrors[field] = messages[0];
        }
        setErrors(apiErrors);
        if (Object.keys(apiErrors).length === 0) setMessage(error.message);
      } else {
        setMessage(describeError(error));
      }
    }
  }

  return { errors, message, submitting, submit };
}
