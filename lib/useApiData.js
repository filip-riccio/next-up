"use client";

import { useEffect, useEffectEvent, useState } from "react";
import { readCache, writeCache, forgetCache } from "./apiCache";

// Every useApiData on screen puts its reload function here, so a save can
// refresh whatever is showing (see reloadAll and lib/afterSave.js).
const reloaders = new Set();

// Reloads everything on screen and resolves when it's all back.
export function reloadAll() {
  return Promise.all([...reloaders].map((reload) => reload()));
}

// Loads something from the API when a component first shows, and again
// whenever `key` changes (e.g. a different project).
//
//   const { data, error, loading } = useApiData(`project-${projectId}`, () =>
//     projects.get(projectId),
//   );
//
// `key` names exactly what's loaded (see lib/apiCache.js). If it's been
// loaded before (or preloaded), that copy shows straight away with no
// "Loading…", and a fresh copy is fetched in the background and swapped
// in when it arrives ("stale while revalidate").
//
// A `key` of null means "nothing to load (yet)": no request is made and it
// isn't loading, e.g. useApiData(projectId ? `project-${projectId}` : null,
// ...) when there may not be a project.
//
// A response for a key we've already moved away from is ignored, so a slow
// request can't overwrite a newer one.
export default function useApiData(key, load) {
  // The data itself lives in the cache. This state is for re-rendering
  // when a response arrives, and for the error if there's nothing cached.
  const [result, setResult] = useState({ key: null, error: null });

  // useEffectEvent lets the effect call the latest `load` without re-running
  // every time the component re-renders with a new arrow function. The
  // effect only re-runs when `key` changes.
  const loadLatest = useEffectEvent(load);

  useEffect(() => {
    if (key === null) return;
    let stillWanted = true;

    loadLatest()
      .then((data) => {
        writeCache(key, data);
        if (stillWanted) setResult({ key, error: null });
      })
      .catch((error) => {
        // Gone (deleted, or never existed): don't keep showing an old copy.
        if (error.status === 404) forgetCache(key);
        if (stillWanted) setResult({ key, error });
      });

    return () => {
      stillWanted = false;
    };
  }, [key]);

  // A quiet reload after a save: keeps showing the current data (no
  // "Loading…") until the new data arrives. If it fails, the current data
  // stays.
  useEffect(() => {
    if (key === null) return;

    async function reload() {
      try {
        const data = await loadLatest();
        writeCache(key, data);
        setResult({ key, error: null });
      } catch {
        // Keep what's on screen.
      }
    }

    reloaders.add(reload);
    return () => reloaders.delete(reload);
  }, [key]);

  if (key === null) return { data: null, error: null, loading: false };

  // Anything cached shows straight away, even while a fresh copy loads.
  const cached = readCache(key);
  if (cached !== undefined)
    return { data: cached, error: null, loading: false };

  // Nothing cached: an error for this key, or still loading.
  const isCurrent = result.key === key;
  return {
    data: null,
    error: isCurrent ? result.error : null,
    loading: !isCurrent,
  };
}
