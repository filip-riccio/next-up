"use client";

import "./globals.css";
import FullPageMessage from "@/components/ui/FullPageMessage";
import Button from "@/components/ui/Button";

// The last resort: when the root layout itself crashes, error.js can't
// help (it lives inside that layout), so this replaces the whole page,
// <html> and <body> included.
export default function GlobalError({ reset }) {
  return (
    <html lang="en">
      <body>
        <FullPageMessage
          title="Something went wrong"
          message="Next Up hit a problem it couldn't recover from."
        >
          <Button variant="primary" onClick={reset}>
            Try again
          </Button>
        </FullPageMessage>
      </body>
    </html>
  );
}
