import SideBar from "@/components/SideBar";

export default function TeamLayout({ children }) {
  return (
    <>
      <SideBar />
      {children}
    </>
  );
}
