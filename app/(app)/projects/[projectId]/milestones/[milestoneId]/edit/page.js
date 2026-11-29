import MilestoneEditPanel from "@/components/milestones/MilestoneEditPanel";

export default async function EditMilestonePage({ params }) {
  const { projectId, milestoneId } = await params;

  return <MilestoneEditPanel projectId={projectId} milestoneId={milestoneId} />;
}
