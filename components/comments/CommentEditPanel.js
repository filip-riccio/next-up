"use client";

import { usePathname, useRouter } from "next/navigation";
import ResourceFormPanel from "@/components/panels/ResourceFormPanel";
import { panelTransitionTypes } from "@/components/panels/panelMoves";
import PanelMessage from "@/components/ui/PanelMessage";
import DeleteWithConfirm from "@/components/ui/DeleteWithConfirm";
import useApiData from "@/lib/useApiData";
import useSession from "@/lib/useSession";
import { comments, describeError } from "@/lib/api";
import { afterSave } from "@/lib/afterSave";
import CommentForm from "./CommentForm";

// Editing (or deleting) one of your own comments, on a project or a task
// (with a taskId it's on the task). Opened by clicking your comment.
export default function CommentEditPanel({ projectId, taskId, commentId }) {
  const router = useRouter();
  const pathname = usePathname();
  const { user } = useSession();
  const onTask = Boolean(taskId);
  const parentId = onTask ? taskId : projectId;
  const backHref = onTask
    ? `/projects/${projectId}/tasks/${taskId}`
    : `/projects/${projectId}`;
  const { data: comment, error, loading } = useApiData(commentId, () =>
    comments.get(commentId),
  );

  function goBack() {
    router.push(backHref, {
      transitionTypes: panelTransitionTypes(pathname, backHref),
    });
  }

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
    goBack();
  }

  async function handleDelete() {
    await comments.remove(commentId);
    afterSave({ resource: "comments", action: "delete", targetId: commentId });
    goBack();
  }

  let content;
  if (loading) {
    content = <PanelMessage>Loading comment…</PanelMessage>;
  } else if (error || comment.commentable?.id !== parentId) {
    // Also not found if it's on something else.
    const notFound = !error || error.status === 404;
    content = (
      <PanelMessage error>
        {notFound ? "Comment not found." : describeError(error)}
      </PanelMessage>
    );
  } else if (comment.user?.id !== user?.id) {
    content = (
      <PanelMessage error>You can only edit your own comments.</PanelMessage>
    );
  } else {
    content = (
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
    );
  }

  return <ResourceFormPanel title="Edit Comment">{content}</ResourceFormPanel>;
}
