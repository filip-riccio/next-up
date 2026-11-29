import ResourceList from "@/components/ui/ResourceList";
import CommentRow from "./CommentRow";

export default function CommentList({ comments }) {
  return (
    <ResourceList>
      {comments.map((comment) => (
        <li key={comment.id}>
          <CommentRow comment={comment} />
        </li>
      ))}
    </ResourceList>
  );
}
