import SideBar from "@/components/navigation/SideBar";

export default function DashboardLayout({ children }) {
  return (
    <>
      <SideBar />
      {children}
    </>
  );
}
