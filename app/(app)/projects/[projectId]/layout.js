import ProjectDetailsPanel from "@/components/projects/ProjectDetailsPanel";

// The project panel lives in this layout so it stays mounted (and doesn't
// reload) when going deeper into one of its tasks.
export default async function ProjectLayout({ params, children }) {
  const { projectId } = await params;

  return (
    <>
      <ProjectDetailsPanel projectId={projectId} />
      {children}
    </>
  );
}
