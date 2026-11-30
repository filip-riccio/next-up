"use client";

import ResourceFormPanel from "@/components/panels/ResourceFormPanel";
import usePanelNavigate from "@/components/panels/usePanelNavigate";
import useSession from "@/lib/useSession";
import { comments } from "@/lib/api";
import { afterSave } from "@/lib/afterSave";
import { useTaskHref } from "@/lib/taskHref";
import CommentForm from "./CommentForm";

// A new comment on a project (/projects/[id]/comments/new) or on a task
// (.../tasks/[taskId]/comments/new): with a taskId it's on the task.
// The API doesn't fill in the author from the login, so the logged-in user
// is sent as authored_by. Once accepted (202) it shows in the Comments tab
// straight away as pending, under your name.
export default function CommentCreatePanel({ projectId, taskId }) {
  const goTo = usePanelNavigate();
  const { user } = useSession();
  const onTask = Boolean(taskId);
  // Back to the task (wherever it was opened from) or the project.
  const taskHref = useTaskHref(taskId);
  const backHref = onTask ? taskHref : `/projects/${projectId}`;

  async function handleSave({ content }) {
    const body = {
      content,
      commentable_type: onTask ? "task" : "project",
      commentable_id: onTask ? taskId : projectId,
      authored_by: user?.id,
    };
    await comments.create(body);
    afterSave({
      resource: "comments",
      action: "create",
      // Shaped like a comment from the API, so CommentRow can show it.
      fields: { ...body, user, created: { human: "just now" } },
    });
    goTo(backHref);
  }

  return (
    <ResourceFormPanel title="New Comment">
      <CommentForm
        submitLabel="Post Comment"
        cancelHref={backHref}
        onSave={handleSave}
      />
    </ResourceFormPanel>
  );
}
