import { users, tasks } from "@/lib/api";
import withoutOrphans from "@/lib/withoutOrphans";

// Everyone, and every task, loaded side by side. The users list has no task
// counts and the API has no single-user route, so both team panels load
// both and work out what they need from them.
export default async function loadTeam() {
  const [userPage, taskPage] = await Promise.all([
    users.list({ perPage: 100 }),
    tasks.list({ perPage: 100 }),
  ]);
  return { members: userPage.data, tasks: withoutOrphans(taskPage.data) };
}
