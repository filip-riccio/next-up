import CommentCreatePanel from "@/components/comments/CommentCreatePanel";

export default async function NewTaskCommentPage({ params }) {
  const { projectId, taskId } = await params;

  return <CommentCreatePanel projectId={projectId} taskId={taskId} />;
}
