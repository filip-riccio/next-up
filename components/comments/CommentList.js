"use client";

import ResourceList from "@/components/ui/ResourceList";
import useSession from "@/lib/useSession";
import CommentRow from "./CommentRow";

// `baseHref` is the project's or task's URL. Your own comments open their
// edit panel from there; other people's are plain rows.
export default function CommentList({
  comments,
  baseHref,
  empty = "No comments yet.",
}) {
  const { user } = useSession();

  return (
    <ResourceList empty={empty}>
      {comments.map((comment) => (
        <li key={comment.id}>
          <CommentRow
            comment={comment}
            href={
              comment.user?.id === user?.id
                ? `${baseHref}/comments/${comment.id}/edit`
                : undefined
            }
          />
        </li>
      ))}
    </ResourceList>
  );
}
