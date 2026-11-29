import SideBar from "@/components/navigation/SideBar";
import RequireLogin from "@/components/auth/RequireLogin";

// Shared by every page that needs a login: dashboard, projects, tasks, team.
// "(app)" is a route group, so it doesn't appear in the URL.
export default function AppLayout({ children }) {
  return (
    <RequireLogin>
      <SideBar />
      {children}
    </RequireLogin>
  );
}
