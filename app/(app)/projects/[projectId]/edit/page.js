import ProjectEditPanel from "@/components/projects/ProjectEditPanel";

export default async function EditProjectPage({ params }) {
  const { projectId } = await params;

  return <ProjectEditPanel projectId={projectId} />;
}
