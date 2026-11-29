import Breadcrumb from "@/components/navigation/Breadcrumb";
import PanelArea from "@/components/panels/PanelArea";
import TeamListPanel from "@/components/team/TeamListPanel";

// The team list stays mounted while a member's tasks are open beside it.
export default function TeamLayout({ children }) {
  return (
    <>
      <Breadcrumb />
      <PanelArea>
        <TeamListPanel />
        {children}
      </PanelArea>
    </>
  );
}
