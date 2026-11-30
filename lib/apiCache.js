// Everything useApiData has loaded, by key, kept in memory for as long as
// the page is open (a refresh starts empty). Panels show what's here
// straight away and fetch a fresh copy in the background.
//
// Keys say exactly what was loaded, e.g. "project-1" (just the project)
// and "project-full-1" (with its tasks, milestones and comments), so two
// different requests never share an entry.

const cache = new Map();

export function readCache(key) {
  return cache.get(key);
}

export function writeCache(key, data) {
  cache.set(key, data);
}

export function forgetCache(key) {
  cache.delete(key);
}

// On login and logout, so one person's data never shows for another.
export function clearCache() {
  cache.clear();
}
