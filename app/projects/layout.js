import SideBar from "@/components/SideBar";

export default function ProjectsLayout({ children }) {
  return (
    <>
      <SideBar />
      {children}
    </>
  );
}
