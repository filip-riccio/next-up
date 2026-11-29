"use client";

import { useEffect, useEffectEvent, useState } from "react";

// Loads something from the API when a component first shows, and again
// whenever `key` changes (e.g. a different project id).
//
//   const { data, error, loading } = useApiData(projectId, () =>
//     projects.get(projectId),
//   );
//
// The result remembers which key it was for. If the key changes, the old
// data belongs to the old key, so it counts as loading until the new
// response arrives. A response for a key we've already moved away from
// is ignored, so a slow request can't overwrite a newer one.
export default function useApiData(key, load) {
  const [result, setResult] = useState({ key: null, data: null, error: null });

  // useEffectEvent lets the effect call the latest `load` without re-running
  // every time the component re-renders with a new arrow function. The
  // effect only re-runs when `key` changes.
  const loadLatest = useEffectEvent(load);

  useEffect(() => {
    let stillWanted = true;

    loadLatest()
      .then((data) => {
        if (stillWanted) setResult({ key, data, error: null });
      })
      .catch((error) => {
        if (stillWanted) setResult({ key, data: null, error });
      });

    return () => {
      stillWanted = false;
    };
  }, [key]);

  const isCurrent = result.key === key;

  return {
    data: isCurrent ? result.data : null,
    error: isCurrent ? result.error : null,
    loading: !isCurrent,
  };
}
