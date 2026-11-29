"use client";

import useSession from "@/lib/useSession";
import { clearSession } from "@/lib/session";
import Button from "@/components/ui/Button";
import styles from "./UserCard.module.css";

// Bottom of the sidebar: who's logged in and a way out, or a way in.
export default function UserCard({ className }) {
  const { user } = useSession();

  // RequireLogin notices the session is gone and sends the user to /login.
  function handleLogout() {
    clearSession();
  }

  return (
    <div className={`${styles.card} ${className ?? ""}`}>
      {user ? (
        <>
          <span className={styles.name}>{user.name}</span>
          <Button onClick={handleLogout}>Log out</Button>
        </>
      ) : (
        <Button href="/login">Log in</Button>
      )}
    </div>
  );
}
