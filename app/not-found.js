import FullPageMessage from "@/components/ui/FullPageMessage";
import Button from "@/components/ui/Button";

// Any URL that isn't a page, e.g. /nope. (A missing project or task is
// different: its URL is a real page, the data loads in the browser, and
// the panel says "Project not found." itself.)
export default function NotFound() {
  return (
    <FullPageMessage
      title="Page not found"
      message="There's nothing at this address. It may have moved, or the link is wrong."
    >
      <Button href="/dashboard" variant="primary">
        Go to the dashboard
      </Button>
    </FullPageMessage>
  );
}
