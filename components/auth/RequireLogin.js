"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import useSession from "@/lib/useSession";
import { preloadWorkspace } from "@/lib/preload";

// Shows the app only to a logged-in user. Anyone else is sent to /login.
// Nothing renders until the session has been read, so a logged-out visitor
// never sees a flash of the app.
export default function RequireLogin({ children }) {
  const router = useRouter();
  const { user, loaded } = useSession();

  useEffect(() => {
    if (loaded && !user) {
      router.replace("/login");
    }
    // Logged in: start loading the rest of the workspace in the background,
    // so other pages open straight away (lib/preload.js).
    if (loaded && user) {
      preloadWorkspace();
    }
  }, [loaded, user, router]);

  return loaded && user ? children : null;
}
