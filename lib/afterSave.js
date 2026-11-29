import { addPending, removePending } from "./pending";
import { reloadAll } from "./useApiData";

// How long the queue worker usually takes to finish a save after the API
// says 202. Measured at well under half a second; this leaves some room.
const QUEUE_WAIT_MS = 750;

function wait(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

// Call after the API has accepted a save (202). The change shows as pending
// straight away. Then, in the background: wait for the queue worker, reload
// everything on screen, and only then clear the pending change, so the real
// record replaces it with no gap.
//
//   afterSave({ resource: "projects", action: "create", fields: values });
export async function afterSave(change) {
  const pendingId = addPending(change);
  await wait(QUEUE_WAIT_MS);
  await reloadAll();
  removePending(pendingId);
}
