"use client";

import { usePathname, useRouter } from "next/navigation";
import ResourceFormPanel from "@/components/panels/ResourceFormPanel";
import { panelTransitionTypes } from "@/components/panels/panelMoves";
import { projects } from "@/lib/api";
import { afterSave } from "@/lib/afterSave";
import ProjectForm from "./ProjectForm";

// /projects/new. Once the API accepts the new project (202) it shows in the
// list straight away as pending, and the form slides away.
export default function ProjectCreatePanel() {
  const router = useRouter();
  const pathname = usePathname();

  async function handleSave(values) {
    await projects.create(values);
    // Not awaited: it runs in the background while we go back to the list.
    afterSave({ resource: "projects", action: "create", fields: values });
    router.push("/projects", {
      transitionTypes: panelTransitionTypes(pathname, "/projects"),
    });
  }

  return (
    <ResourceFormPanel title="New Project">
      <ProjectForm
        submitLabel="Create Project"
        cancelHref="/projects"
        onSave={handleSave}
      />
    </ResourceFormPanel>
  );
}
