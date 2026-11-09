import SideBar from "@/components/SideBar";

export default function TasksLayout({ children }) {
  return (
    <>
      <SideBar />
      {children}
    </>
  );
}
