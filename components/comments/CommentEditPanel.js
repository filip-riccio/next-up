"use client";

import ResourceFormPanel from "@/components/panels/ResourceFormPanel";
import usePanelNavigate from "@/components/panels/usePanelNavigate";
import PanelMessage, { loadingStatus } from "@/components/ui/PanelMessage";
import DeleteWithConfirm from "@/components/ui/DeleteWithConfirm";
import useApiData from "@/lib/useApiData";
import useSession from "@/lib/useSession";
import { comments } from "@/lib/api";
import { afterSave } from "@/lib/afterSave";
import { useTaskHref } from "@/lib/taskHref";
import CommentForm from "./CommentForm";

// Editing (or deleting) one of your own comments, on a project or a task
// (with a taskId it's on the task). Opened by clicking your comment.
export default function CommentEditPanel({ projectId, taskId, commentId }) {
  const goTo = usePanelNavigate();
  const { user } = useSession();
  const onTask = Boolean(taskId);
  const parentId = onTask ? taskId : projectId;
  // Back to the task (wherever it was opened from) or the project.
  const taskHref = useTaskHref(taskId);
  const backHref = onTask ? taskHref : `/projects/${projectId}`;
  const {
    data: comment,
    error,
    loading,
  } = useApiData(`comment-${commentId}`, () => comments.get(commentId));

  async function handleSave({ content }) {
    // The API wants what it's on and who wrote it sent with every update.
    await comments.update(commentId, {
      content,
      commentable_type: onTask ? "task" : "project",
      commentable_id: parentId,
      authored_by: user?.id,
    });
    afterSave({
      resource: "comments",
      action: "update",
      targetId: commentId,
      fields: { content },
    });
    goTo(backHref);
  }

  async function handleDelete() {
    await comments.remove(commentId);
    afterSave({ resource: "comments", action: "delete", targetId: commentId });
    goTo(backHref);
  }

  const status =
    loadingStatus({
      loading,
      error,
      what: "comment",
      missing: comment && comment.commentable?.id !== parentId,
    }) ??
    (comment.user?.id !== user?.id ? (
      <PanelMessage error>You can only edit your own comments.</PanelMessage>
    ) : null);

  return (
    <ResourceFormPanel title="Edit Comment">
      {status ?? (
        <>
          <CommentForm
            initialValues={comment}
            submitLabel="Save Changes"
            cancelHref={backHref}
            onSave={handleSave}
          />
          <DeleteWithConfirm
            label="Delete comment"
            title="Delete comment?"
            message="Delete this comment? This can't be undone."
            onDelete={handleDelete}
          />
        </>
      )}
    </ResourceFormPanel>
  );
}
