import MemberTasksPanel from "@/components/team/MemberTasksPanel";

// A team member and their tasks. A layout (not just a page) so the panel
// stays while you're inside one of their tasks.
export default async function TeamMemberLayout({ params, children }) {
  const { userId } = await params;

  return (
    <>
      <MemberTasksPanel userId={userId} />
      {children}
    </>
  );
}
