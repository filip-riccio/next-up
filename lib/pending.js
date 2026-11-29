"use client";

import { useSyncExternalStore } from "react";

// Saves the API has accepted (202) but the queue worker hasn't finished yet.
// Lists show them straight away (dimmed, with a spinner) instead of waiting
// for the real record to come back.
//
// Each change looks like:
//   { pendingId: 1, resource: "projects", action: "create", fields: {...} }
//   { pendingId: 2, resource: "projects", action: "update", targetId, fields }
//   { pendingId: 3, resource: "projects", action: "delete", targetId }

let changes = [];
let nextPendingId = 1;
const listeners = new Set();
const NONE = [];

function announce() {
  for (const listener of listeners) listener();
}

export function addPending(change) {
  const pendingId = nextPendingId++;
  changes = [...changes, { ...change, pendingId }];
  announce();
  return pendingId;
}

export function removePending(pendingId) {
  changes = changes.filter((change) => change.pendingId !== pendingId);
  announce();
}

// Same useSyncExternalStore pattern as useSession: subscribe, the browser
// value, and the server value (nothing is ever pending on the server).
function subscribe(onChange) {
  listeners.add(onChange);
  return () => listeners.delete(onChange);
}

export function usePending(resource) {
  const all = useSyncExternalStore(
    subscribe,
    () => changes,
    () => NONE,
  );
  return all.filter((change) => change.resource === resource);
}

// Mixes pending changes into a list from the API. Changed items get
// `pending: true`. Created items have no id yet, so they get a temporary
// one and go on the end.
//
// `belongsHere(fields)` picks which new items go in this list, e.g. only
// tasks for this project. Without it, every new item does.
//
//   applyPending(project.tasks, pendingTasks,
//     (task) => task.project_id === projectId);
export function applyPending(items, pending, belongsHere = () => true) {
  const updated = items.map((item) => applyPendingTo(item, pending));

  const created = pending
    .filter((change) => change.action === "create")
    .filter((change) => belongsHere(change.fields))
    .map((change) => ({
      ...change.fields,
      id: `pending-${change.pendingId}`,
      pending: true,
    }));

  return [...updated, ...created];
}

// The same for one item, e.g. the project on its details card.
export function applyPendingTo(item, pending) {
  const mine = pending.filter((change) => change.targetId === item.id);
  if (mine.length === 0) return item;

  const fields = Object.assign({}, ...mine.map((change) => change.fields));
  return { ...item, ...fields, pending: true };
}
