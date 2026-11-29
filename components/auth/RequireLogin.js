"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import useSession from "@/lib/useSession";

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
  }, [loaded, user, router]);

  return loaded && user ? children : null;
}
