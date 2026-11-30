import CommentCreatePanel from "@/components/comments/CommentCreatePanel";

export default async function NewTaskCommentPage({ params }) {
  const { taskId } = await params;

  return <CommentCreatePanel taskId={taskId} />;
}
