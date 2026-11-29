import CommentEditPanel from "@/components/comments/CommentEditPanel";

export default async function EditProjectCommentPage({ params }) {
  const { projectId, commentId } = await params;

  return <CommentEditPanel projectId={projectId} commentId={commentId} />;
}
