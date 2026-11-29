import LoginForm from "@/components/auth/LoginForm";
import styles from "./page.module.css";

export default function LoginPage() {
  return (
    <main className={styles.page}>
      {/* Less padding on phones, more from the sm breakpoint up. */}
      <div className={`${styles.card} p-6 sm:p-10`}>
        {/* Same two colours as the sidebar logo. */}
        <h1 className={styles.title}>
          Next <span className={styles.titleUp}>Up</span>
        </h1>
        <p className={styles.subtitle}>Log in to your workspace</p>
        <LoginForm />
      </div>
    </main>
  );
}
