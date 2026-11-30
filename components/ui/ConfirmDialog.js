"use client";

import { useEffect, useRef } from "react";
import Button from "./Button";
import styles from "./ConfirmDialog.module.css";

// "Are you sure?" built on the browser's own <dialog>. showModal() handles
// the hard parts: focus moves into the dialog and stays there, the page
// behind can't be clicked, and Escape closes it.
export default function ConfirmDialog({
  open,
  title,
  message,
  confirmLabel,
  cancelLabel = "Cancel",
  busyLabel,
  busy,
  error,
  onConfirm,
  onCancel,
}) {
  const dialogRef = useRef(null);

  // Open or close the real dialog to match `open`. While it's open the page
  // behind can't scroll either (same as the phone menu).
  useEffect(() => {
    const dialog = dialogRef.current;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();

    if (!open) return;
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  return (
    // onClose also fires when Escape closes it, so the parent's state
    // always matches what's on screen.
    <dialog ref={dialogRef} className={styles.dialog} onClose={onCancel}>
      <h2 className={styles.title}>{title}</h2>
      <p className={styles.message}>{message}</p>
      {error && <p className={styles.error}>{error}</p>}
      <div className={styles.actions}>
        <Button onClick={onCancel} disabled={busy}>
          {cancelLabel}
        </Button>
        <Button variant="danger" onClick={onConfirm} disabled={busy}>
          {busy ? busyLabel : confirmLabel}
        </Button>
      </div>
    </dialog>
  );
}
