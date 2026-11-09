import SideBar from "@/components/navigation/SideBar";
import Breadcrumb from "@/components/navigation/Breadcrumb";

export default function ProjectsLayout({ children }) {
  return (
    <>
      <SideBar />
      <Breadcrumb />
      {children}
    </>
  );
}
