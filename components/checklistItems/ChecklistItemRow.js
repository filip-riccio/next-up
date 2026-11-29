"use client";

import { useState } from "react";
import Link from "next/link";
import ResourceRow from "@/components/ui/ResourceRow";
import { checklistItems } from "@/lib/api";
import { afterSave } from "@/lib/afterSave";
import styles from "./ChecklistItemRow.module.css";

// One checklist item. Ticking the box saves straight away: no form, one tap.
// The tick shows at once (pending, with the spinner) and is confirmed once
// the queue worker has saved it.
export default function ChecklistItemRow({ checklistItem, editHref }) {
  // The API sends completed as 1 or 0, not true or false.
  const completed = Boolean(checklistItem.completed);
  const [saving, setSaving] = useState(false);
  const [failed, setFailed] = useState(false);

  async function handleToggle() {
    setSaving(true);
    setFailed(false);
    try {
      // The API wants the task and label sent with every update, even a tick.
      await checklistItems.update(checklistItem.id, {
        task_id: checklistItem.task_id,
        label: checklistItem.label,
        completed: !completed,
      });
      afterSave({
        resource: "checklist-items",
        action: "update",
        targetId: checklistItem.id,
        fields: { completed: !completed },
      });
    } catch {
      setFailed(true);
    }
    setSaving(false);
  }

  return (
    <ResourceRow pending={checklistItem.pending}>
      <div className={styles.item}>
        <label className={styles.check}>
          <input
            type="checkbox"
            checked={completed}
            onChange={handleToggle}
            // Not while a save is on its way, or for a new item with no id yet.
            disabled={saving || checklistItem.pending}
          />
          <span className={completed ? styles.completed : undefined}>
            {checklistItem.label}
          </span>
        </label>
        {failed && <span className={styles.failed}>Couldn&apos;t save</span>}
        {/* A new item has no real id yet, so nothing to edit. */}
        {!checklistItem.pending && (
          <Link href={editHref} className={styles.edit}>
            Edit
          </Link>
        )}
      </div>
    </ResourceRow>
  );
}
