"use client";

import { useState } from "react";
import Panel from "@/components/panels/Panel";
import PanelMessage from "@/components/ui/PanelMessage";
import Button from "@/components/ui/Button";
import useApiData from "@/lib/useApiData";
import { usePending, applyPending } from "@/lib/pending";
import { tasks, describeError } from "@/lib/api";
import withoutOrphans from "@/lib/withoutOrphans";
import TaskList from "./TaskList";
import styles from "./AllTasksPanel.module.css";

// Every task across all projects. The API sends 50 at a time, so later
// pages are added on with "Load more".
export default function AllTasksPanel() {
  const { data: firstPage, error, loading } = useApiData("tasks", () =>
    tasks.list(),
  );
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

  if (loading) {
    return (
      <Panel title="All Tasks" actions={newButton}>
        <PanelMessage>Loading tasks…</PanelMessage>
      </Panel>
    );
  }

  if (error) {
    return (
      <Panel title="All Tasks" actions={newButton}>
        <PanelMessage error>{describeError(error)}</PanelMessage>
      </Panel>
    );
  }

  const pages = [firstPage, ...laterPages];
  const allTasks = applyPending(
    withoutOrphans(pages.flatMap((page) => page.data)),
    pending,
  );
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
    <Panel title="All Tasks" actions={newButton}>
      {allTasks.length === 0 ? (
        <PanelMessage>No tasks yet.</PanelMessage>
      ) : (
        <TaskList tasks={allTasks} />
      )}

      {moreError && <PanelMessage error>{describeError(moreError)}</PanelMessage>}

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
