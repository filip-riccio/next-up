import MilestoneCreatePanel from "@/components/milestones/MilestoneCreatePanel";

export default async function NewMilestonePage({ params }) {
  const { projectId } = await params;

  return <MilestoneCreatePanel projectId={projectId} />;
}
