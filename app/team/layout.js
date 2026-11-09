import SideBar from "@/components/navigation/SideBar";

export default function TeamLayout({ children }) {
  return (
    <>
      <SideBar />
      {children}
    </>
  );
}
