import MemberTasksPanel from "@/components/team/MemberTasksPanel";

export default async function TeamMemberPage({ params }) {
  const { userId } = await params;

  return <MemberTasksPanel userId={userId} />;
}
