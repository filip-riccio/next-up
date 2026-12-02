import { redirect } from "next/navigation";

// "/" has nothing of its own, so send everyone to the login on the server.
// The login page sends anyone already logged in on to /dashboard.
export default function HomePage() {
  redirect("/login");
}
