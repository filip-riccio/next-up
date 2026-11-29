"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { auth, users, ApiError } from "@/lib/api";
import { saveToken, saveUser, clearSession } from "@/lib/session";
import useSession from "@/lib/useSession";
import FormField from "@/components/ui/FormField";
import Button from "@/components/ui/Button";
import styles from "./LoginForm.module.css";

// Same checks as the API's LoginRequest, so most mistakes are caught
// before anything is sent. Returns { field: message } for each problem.
function validate(email, password) {
  const errors = {};

  if (!email.trim()) {
    errors.email = "Enter your email.";
  } else if (!/^\S+@\S+\.\S+$/.test(email)) {
    errors.email = "That doesn't look like an email address.";
  }

  if (!password) {
    errors.password = "Enter your password.";
  }

  return errors;
}

export default function LoginForm() {
  const router = useRouter();
  const { user: loggedInUser, loaded } = useSession();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  // Problems with one field, shown under that field.
  const [errors, setErrors] = useState({});
  // A problem with the whole form, shown above it (e.g. wrong password).
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);

  // Already logged in in this tab? Skip the form.
  useEffect(() => {
    if (loaded && loggedInUser) {
      router.replace("/dashboard");
    }
  }, [loaded, loggedInUser, router]);

  async function handleSubmit(event) {
    event.preventDefault();
    setMessage("");

    const found = validate(email, password);
    setErrors(found);
    if (Object.keys(found).length > 0) {
      return;
    }

    setSubmitting(true);

    try {
      const { token } = await auth.login(email, password);
      saveToken(token);

      // The login only returns a token, so find who we are in the users list.
      const { data } = await users.list();
      const user = data.find(
        (u) => u.email.address.toLowerCase() === email.trim().toLowerCase(),
      );
      saveUser(user ?? { name: email });

      router.push("/dashboard");
    } catch (error) {
      clearSession();
      setSubmitting(false);

      if (error instanceof ApiError && error.status === 422) {
        // The fields were already checked above, so a 422 here means the
        // email and password don't match. It's about both fields, so it
        // goes above the form rather than under the email.
        setMessage(error.message);
      } else if (error instanceof ApiError) {
        setMessage(
          `Something went wrong on the server (${error.status}). Try again.`,
        );
      } else {
        // fetch itself failed: offline, or the API is down.
        setMessage(
          "Can't reach the server. Check your connection and try again.",
        );
      }
    }
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit} noValidate>
      {message && (
        <p className={styles.message} role="alert">
          {message}
        </p>
      )}

      <FormField label="Email" error={errors.email}>
        <input
          type="email"
          autoComplete="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          aria-invalid={Boolean(errors.email)}
        />
      </FormField>

      <FormField label="Password" error={errors.password}>
        <input
          type="password"
          autoComplete="current-password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          aria-invalid={Boolean(errors.password)}
        />
      </FormField>

      <Button type="submit" variant="primary" disabled={submitting}>
        {submitting ? "Logging in…" : "Log in"}
      </Button>
    </form>
  );
}
