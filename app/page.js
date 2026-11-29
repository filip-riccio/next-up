"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import useSession from "@/lib/useSession";

// "/" has nothing of its own: send people to the app or to the login.
export default function HomePage() {
  const router = useRouter();
  const { user, loaded } = useSession();

  useEffect(() => {
    if (loaded) {
      router.replace(user ? "/dashboard" : "/login");
    }
  }, [loaded, user, router]);

  return null;
}
