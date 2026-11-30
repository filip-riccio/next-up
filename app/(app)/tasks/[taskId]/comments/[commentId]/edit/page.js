import CommentEditPanel from "@/components/comments/CommentEditPanel";

export default async function EditTaskCommentPage({ params }) {
  const { taskId, commentId } = await params;

  return <CommentEditPanel taskId={taskId} commentId={commentId} />;
}
