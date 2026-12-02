import Image from "next/image";
import LoginForm from "@/components/auth/LoginForm";
import styles from "./page.module.css";

export default function LoginPage() {
  return (
    <main className={styles.page}>
      {/* Less padding on phones, more from the sm breakpoint up. */}
      <div className={`${styles.card} p-6 sm:p-10`}>
        <h1 className={styles.title}>
          {/* Decorative: the name is right beside it. */}
          <Image src="/logo.svg" alt="" width={36} height={36} priority />
          Next Up
        </h1>
        <p className={styles.subtitle}>Log in to your workspace</p>
        <LoginForm />

        {/* A note "someone left" on the card with the demo login (see README). */}
        <aside className={styles.note} aria-label="Demo login">
          <p className={styles.noteHeading}>demo login</p>
          <p>felix@example.com</p>
          <p>password: next-up-demo</p>
        </aside>
      </div>
    </main>
  );
}
