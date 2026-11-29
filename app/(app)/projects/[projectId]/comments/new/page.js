import CommentCreatePanel from "@/components/comments/CommentCreatePanel";

export default async function NewProjectCommentPage({ params }) {
  const { projectId } = await params;

  return <CommentCreatePanel projectId={projectId} />;
}
