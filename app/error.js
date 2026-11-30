"use client";

import { useEffect } from "react";
import FullPageMessage from "@/components/ui/FullPageMessage";
import Button from "@/components/ui/Button";

// Shown instead of a page when something in it crashes while rendering,
// so people get a way out instead of a blank screen. `reset` renders the
// page again. Problems talking to the API don't land here: panels show
// those themselves.
export default function Error({ error, reset }) {
  // Still worth seeing in the browser console while developing.
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <FullPageMessage
      title="Something went wrong"
      message="This page hit a problem it couldn't recover from. Trying again often fixes it."
    >
      <Button variant="primary" onClick={reset}>
        Try again
      </Button>
      <Button href="/dashboard">Go to the dashboard</Button>
    </FullPageMessage>
  );
}
