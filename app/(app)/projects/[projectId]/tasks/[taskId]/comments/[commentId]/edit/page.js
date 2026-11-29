import CommentEditPanel from "@/components/comments/CommentEditPanel";

export default async function EditTaskCommentPage({ params }) {
  const { projectId, taskId, commentId } = await params;

  return (
    <CommentEditPanel
      projectId={projectId}
      taskId={taskId}
      commentId={commentId}
    />
  );
}
