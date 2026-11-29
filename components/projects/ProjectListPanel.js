"use client";

import Panel from "@/components/panels/Panel";
import PanelMessage from "@/components/ui/PanelMessage";
import Button from "@/components/ui/Button";
import useApiData from "@/lib/useApiData";
import { usePending, applyPending } from "@/lib/pending";
import { projects, describeError } from "@/lib/api";
import ProjectList from "./ProjectList";

// The first panel on /projects. Loads in the browser because the API token
// is in sessionStorage. Only the first page (50 projects) for now.
export default function ProjectListPanel() {
  const { data, error, loading } = useApiData("projects", () =>
    projects.list(),
  );
  // Saves still waiting on the queue worker, shown in the list straight away.
  const pending = usePending("projects");

  let content;
  if (loading) {
    content = <PanelMessage>Loading projects…</PanelMessage>;
  } else if (error) {
    content = <PanelMessage error>{describeError(error)}</PanelMessage>;
  } else {
    const shown = applyPending(data.data, pending);
    content =
      shown.length === 0 ? (
        <PanelMessage>No projects yet.</PanelMessage>
      ) : (
        <ProjectList projects={shown} />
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
