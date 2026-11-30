"use client";

import { useState } from "react";

// True once `value` differs from what it was on the first render, e.g. a
// form's fields compared with how the form opened. Comparing the JSON
// means objects with the same fields count as unchanged, so typing a
// letter and deleting it again isn't a change.
//
//   const changed = useChanged(values);
export default function useChanged(value) {
  const [start] = useState(() => JSON.stringify(value));
  return JSON.stringify(value) !== start;
}
