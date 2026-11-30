"use client";

import { useState } from "react";
import useFormSubmit from "@/lib/useFormSubmit";
import useChanged from "@/lib/useChanged";
import ResourceForm from "@/components/ui/ResourceForm";
import FormField from "@/components/ui/FormField";
import useApiData from "@/lib/useApiData";
import { users, projects } from "@/lib/api";

const statuses = [
  { value: "todo", label: "To do" },
  { value: "in_progress", label: "In progress" },
  { value: "done", label: "Done" },
];

// Same rules as the API's StoreTaskRequest / UpdateTaskRequest.
function validate(values) {
  const errors = {};
  if (!values.project_id) errors.project_id = "Choose a project.";
  if (!values.name.trim()) errors.name = "Give the task a name.";
  if (!values.description.trim())
    errors.description = "Add a short description.";
  return errors;
}

// The fields for creating or editing a task. `onSave(body, { assignee,
// project })` does the request; the chosen user and project come along so
// the page can show their names straight away while the save is pending.
// If onSave throws, the errors show here and the form stays open.
//
// Inside a project, `projectId` is given. On /tasks/new it isn't, so the
// form shows a Project select instead.
export default function TaskForm({
  projectId,
  initialValues,
  submitLabel,
  cancelHref,
  onSave,
}) {
  const { data: userPage } = useApiData("users", () =>
    users.list({ perPage: 100 }),
  );
  const members = userPage?.data ?? [];
  // Only needed when the project isn't already known.
  const { data: projectPage } = useApiData(
    projectId ? null : "projects-for-form",
    () => projects.list({ perPage: 100 }),
  );
  const projectOptions = projectPage?.data ?? [];

  const [values, setValues] = useState({
    project_id: projectId ?? "",
    name: initialValues?.name ?? "",
    description: initialValues?.description ?? "",
    status: initialValues?.status ?? "todo",
    // The date input wants "YYYY-MM-DD" or "", which is what the API sends.
    due_date: initialValues?.due_date ?? "",
    // The select works with ids; "" means nobody.
    assigned_to: initialValues?.assigned_to?.id ?? "",
  });
  const changed = useChanged(values);
  const form = useFormSubmit({
    validate: () => validate(values),
    save: () =>
      onSave(
        {
          project_id: values.project_id,
          name: values.name.trim(),
          description: values.description.trim(),
          status: values.status,
          // Empty means "no date" / "nobody" to the API.
          due_date: values.due_date || null,
          assigned_to: values.assigned_to || null,
        },
        {
          assignee:
            members.find((member) => member.id === values.assigned_to) ?? null,
          project:
            projectOptions.find(
              (project) => project.id === values.project_id,
            ) ?? null,
        },
      ),
  });

  function handleChange(event) {
    setValues({ ...values, [event.target.name]: event.target.value });
  }

  return (
    <ResourceForm
      submitLabel={submitLabel}
      cancelHref={cancelHref}
      onSubmit={form.submit}
      submitting={form.submitting}
      message={form.message}
      changed={changed}
    >
      <FormField label="Task name" error={form.errors.name}>
        <input
          name="name"
          value={values.name}
          onChange={handleChange}
          aria-invalid={Boolean(form.errors.name)}
        />
      </FormField>

      <FormField label="Description" error={form.errors.description}>
        <textarea
          name="description"
          rows={5}
          value={values.description}
          onChange={handleChange}
          aria-invalid={Boolean(form.errors.description)}
        />
      </FormField>

      {!projectId && (
        <FormField label="Project" error={form.errors.project_id}>
          <select
            name="project_id"
            value={values.project_id}
            onChange={handleChange}
            aria-invalid={Boolean(form.errors.project_id)}
          >
            <option value="">Choose a project…</option>
            {projectOptions.map((project) => (
              <option key={project.id} value={project.id}>
                {project.name}
              </option>
            ))}
          </select>
        </FormField>
      )}

      <FormField label="Status" error={form.errors.status}>
        <select name="status" value={values.status} onChange={handleChange}>
          {statuses.map((status) => (
            <option key={status.value} value={status.value}>
              {status.label}
            </option>
          ))}
        </select>
      </FormField>

      <FormField label="Due date" error={form.errors.due_date}>
        <input
          type="date"
          name="due_date"
          value={values.due_date}
          onChange={handleChange}
          aria-invalid={Boolean(form.errors.due_date)}
        />
      </FormField>

      <FormField label="Assigned to" error={form.errors.assigned_to}>
        <select
          name="assigned_to"
          value={values.assigned_to}
          onChange={handleChange}
        >
          <option value="">Unassigned</option>
          {members.map((member) => (
            <option key={member.id} value={member.id}>
              {member.name}
            </option>
          ))}
        </select>
      </FormField>
    </ResourceForm>
  );
}
