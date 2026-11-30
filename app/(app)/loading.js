import Spinner from "@/components/ui/Spinner";
import styles from "./loading.module.css";

// Shown while a page's code is still loading, e.g. the first visit to
// /tasks. It fills the same area as the panels (beside the sidebar from
// md up). The data itself loads in the browser after that, so the panels
// show their own "Loading…" for it.
export default function Loading() {
  return (
    <div className={`${styles.loading} col-span-full md:col-[2/-1]`}>
      <Spinner label="Loading" />
    </div>
  );
}
