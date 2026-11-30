"use client";

import Panel from "@/components/panels/Panel";
import { loadingStatus } from "@/components/ui/PanelMessage";
import Button from "@/components/ui/Button";
import useApiData from "@/lib/useApiData";
import { usePending, applyPending } from "@/lib/pending";
import { projects } from "@/lib/api";
import ListToolbar from "@/components/ui/ListToolbar";
import useListControls from "@/lib/useListControls";
import ProjectList from "./ProjectList";

// The dates are ISO strings ("2026-11-23T01:00:00+00:00"), so A to Z is
// also oldest to newest. New projects (still pending) have no date yet;
// "9999" counts them as the newest.
const sorts = [
  {
    id: "created",
    label: "Created",
    value: (project) => project.created?.string ?? "9999",
    descending: true,
  },
  { id: "name", label: "Name", value: (project) => project.name },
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

  const status = loadingStatus({ loading, error, what: "projects" });

  return (
    <Panel
      title="Projects List"
      actions={
        <Button href="/projects/new" variant="primary">
          New
        </Button>
      }
      // Outside the scrolling area, so it stays put while the list scrolls.
      header={
        !status && <ListToolbar {...toolbar} searchLabel="Search projects" />
      }
    >
      {status ?? (
        <ProjectList
          projects={shown}
          empty={searching ? "No projects match." : undefined}
        />
      )}
    </Panel>
  );
}
