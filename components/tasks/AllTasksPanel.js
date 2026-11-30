"use client";

import { useState } from "react";
import Panel from "@/components/panels/Panel";
import PanelMessage, { loadingStatus } from "@/components/ui/PanelMessage";
import Button from "@/components/ui/Button";
import useApiData from "@/lib/useApiData";
import { usePending, applyPending } from "@/lib/pending";
import { tasks, describeError } from "@/lib/api";
import withoutOrphans from "@/lib/withoutOrphans";
import TaskList from "./TaskList";
import taskListOptions from "./taskListOptions";
import ListToolbar from "@/components/ui/ListToolbar";
import useListControls from "@/lib/useListControls";
import styles from "./AllTasksPanel.module.css";

// Every task across all projects. The API sends 50 at a time, so later
// pages are added on with "Load more". Sorting and searching only cover
// the tasks loaded so far.
export default function AllTasksPanel() {
  const {
    data: firstPage,
    error,
    loading,
  } = useApiData("tasks", () => tasks.list());
  // Pages 2, 3... added by "Load more", each { data, meta } like page 1.
  const [laterPages, setLaterPages] = useState([]);
  const [loadingMore, setLoadingMore] = useState(false);
  const [moreError, setMoreError] = useState(null);
  const pending = usePending("tasks");

  // Tasks need a project; the form on /tasks/new asks for one.
  const newButton = (
    <Button href="/tasks/new" variant="primary">
      New
    </Button>
  );

  // Worked out before the loading check (an empty list until page 1
  // loads) because useListControls is a hook, and hooks can't come after
  // an early return.
  const pages = firstPage ? [firstPage, ...laterPages] : [];
  const allTasks = applyPending(
    withoutOrphans(pages.flatMap((page) => page.data)),
    pending,
  );
  const { shown, searching, toolbar } = useListControls(
    allTasks,
    taskListOptions,
  );

  const status = loadingStatus({ loading, error, what: "tasks" });
  if (status) {
    return (
      <Panel title="All Tasks" actions={newButton}>
        {status}
      </Panel>
    );
  }

  const lastMeta = pages.at(-1).meta;

  async function loadMore() {
    setLoadingMore(true);
    setMoreError(null);
    try {
      const next = await tasks.list({ page: lastMeta.current_page + 1 });
      setLaterPages([...laterPages, next]);
    } catch (error) {
      setMoreError(error);
    }
    setLoadingMore(false);
  }

  return (
    <Panel
      title="All Tasks"
      actions={newButton}
      // Outside the scrolling area, so it stays put while the list scrolls.
      header={<ListToolbar {...toolbar} searchLabel="Search tasks" />}
    >
      <TaskList
        tasks={shown}
        basePath="/tasks"
        showProject
        empty={searching ? "No tasks match." : undefined}
      />

      {moreError && (
        <PanelMessage error>{describeError(moreError)}</PanelMessage>
      )}

      {lastMeta.has_more_pages && (
        <div className={styles.more}>
          <Button onClick={loadMore} disabled={loadingMore}>
            {loadingMore ? "Loading…" : "Load more"}
          </Button>
        </div>
      )}
    </Panel>
  );
}
