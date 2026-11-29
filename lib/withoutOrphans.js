// Deleting a project in the API doesn't delete its tasks or milestones.
// They stay behind with no project, so lists across all projects skip them.
export default function withoutOrphans(items) {
  return items.filter((item) => item.project);
}
