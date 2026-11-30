"use client";

import Panel from "@/components/panels/Panel";
import { loadingStatus } from "@/components/ui/PanelMessage";
import Button from "@/components/ui/Button";
import useApiData from "@/lib/useApiData";
import { usePending, applyPending } from "@/lib/pending";
import { projects } from "@/lib/api";
import ListToolbar from "@/components/ui/ListToolbar";
import useListControls from "@/lib/useListControls";
import { byText, reversed } from "@/lib/compare";
import ProjectList from "./ProjectList";

// New projects (still pending) have no created date yet. byText puts
// them last, so newest-first (reversed) puts them at the top. The dates
// are ISO strings, so A to Z is also oldest to newest.
const createdAt = (project) => project.created?.string;
const sorts = [
  { id: "newest", label: "Newest", compare: reversed(byText(createdAt)) },
  { id: "oldest", label: "Oldest", compare: byText(createdAt) },
  { id: "name", label: "Name", compare: byText((project) => project.name) },
];

// The first panel on /projects. Loads in the browser because the API token
// is in sessionStorage. Only the first page (50 projects) for now.
export default function ProjectListPanel() {
  const { data, error, loading } = useApiData("projects", () =>
    projects.list(),
  );
  // Saves still waiting on the queue worker, shown in the list straight away.
  const pending = usePending("projects");

  // A hook, so it runs on every render: on an empty list while loading.
  const all = data ? applyPending(data.data, pending) : [];
  const { shown, searching, toolbar } = useListControls(all, {
    sorts,
    searchText: (project) => `${project.name} ${project.description}`,
  });

  let content = loadingStatus({ loading, error, what: "projects" });
  if (!content) {
    content = (
      <>
        <ListToolbar {...toolbar} searchLabel="Search projects" />
        <ProjectList
          projects={shown}
          empty={searching ? "No projects match." : undefined}
        />
      </>
    );
  }

  return (
    <Panel
      title="Projects List"
      actions={
        <Button href="/projects/new" variant="primary">
          New
        </Button>
      }
    >
      {content}
    </Panel>
  );
}
