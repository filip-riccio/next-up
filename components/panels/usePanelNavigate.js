"use client";

import { usePathname, useRouter } from "next/navigation";
import { panelTransitionTypes } from "./panelMoves";

// Going to another panel URL from code, e.g. back to the list after a save,
// with the same slide animation a link there would get.
//
//   const goTo = usePanelNavigate();
//   goTo(`/projects/${projectId}`);
export default function usePanelNavigate() {
  const router = useRouter();
  const pathname = usePathname();

  return (href) =>
    router.push(href, {
      transitionTypes: panelTransitionTypes(pathname, href),
    });
}
