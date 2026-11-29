"use client";

import Panel from "@/components/panels/Panel";
import PanelMessage from "@/components/ui/PanelMessage";
import useApiData from "@/lib/useApiData";
import { projects, describeError } from "@/lib/api";
import ProjectList from "./ProjectList";

// The first panel on /projects. Loads in the browser because the API token
// is in sessionStorage. Only the first page (50 projects) for now.
export default function ProjectListPanel() {
  const { data, error, loading } = useApiData("projects", () =>
    projects.list(),
  );

  let content;
  if (loading) {
    content = <PanelMessage>Loading projects…</PanelMessage>;
  } else if (error) {
    content = <PanelMessage error>{describeError(error)}</PanelMessage>;
  } else if (data.data.length === 0) {
    content = <PanelMessage>No projects yet.</PanelMessage>;
  } else {
    content = <ProjectList projects={data.data} />;
  }

  return <Panel title="Projects List">{content}</Panel>;
}
