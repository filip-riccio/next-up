import SideBar from "@/components/navigation/SideBar";

export default function ProjectsLayout({ children }) {
  return (
    <>
      <SideBar />
      {children}
    </>
  );
}
