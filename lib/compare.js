// Small compare functions for sorting lists (see useListControls).

// Sorts by the text `getText(item)` gives, A to Z, ignoring case. Items
// with nothing (no due date, nobody assigned) always go last.
export function byText(getText) {
  return (a, b) => {
    const textA = getText(a);
    const textB = getText(b);
    if (!textA && !textB) return 0;
    if (!textA) return 1;
    if (!textB) return -1;
    return textA.localeCompare(textB);
  };
}

// The same order, backwards (missing ones then come first).
export function reversed(compare) {
  return (a, b) => compare(b, a);
}
