import SideBar from "@/components/navigation/SideBar";

export default function TasksLayout({ children }) {
  return (
    <>
      <SideBar />
      {children}
    </>
  );
}
