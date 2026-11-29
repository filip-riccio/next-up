import ResourceRow from "@/components/ui/ResourceRow";

// The API sends the author as `user` and the time as created.human
// ("1 day ago"). With `href` (your own comment) the row opens its edit panel.
export default function CommentRow({ comment, href }) {
  return (
    <ResourceRow
      href={href}
      pending={comment.pending}
      detail={`${comment.user?.name ?? "Someone"} · ${comment.created.human}`}
    >
      <p>{comment.content}</p>
    </ResourceRow>
  );
}
