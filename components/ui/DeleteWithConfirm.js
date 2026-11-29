"use client";

import { useState } from "react";
import Button from "./Button";
import ConfirmDialog from "./ConfirmDialog";
import { describeError } from "@/lib/api";
import styles from "./DeleteWithConfirm.module.css";

// The red delete button at the bottom of an edit panel, and its "are you
// sure?" dialog. `onDelete` does the request (and whatever comes after);
// if it throws, the error shows in the dialog and it stays open.
export default function DeleteWithConfirm({ label, title, message, onDelete }) {
  const [open, setOpen] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [error, setError] = useState("");

  async function handleConfirm() {
    setDeleting(true);
    setError("");
    try {
      await onDelete();
    } catch (error) {
      setDeleting(false);
      setError(describeError(error));
    }
  }

  return (
    <>
      <div className={styles.dangerZone}>
        <Button variant="danger" onClick={() => setOpen(true)}>
          {label}
        </Button>
      </div>

      <ConfirmDialog
        open={open}
        title={title}
        message={message}
        confirmLabel="Delete"
        busyLabel="Deleting…"
        busy={deleting}
        error={error}
        onConfirm={handleConfirm}
        onCancel={() => setOpen(false)}
      />
    </>
  );
}
