import localFont from "next/font/local";
import "./globals.css";
import SideBar from "@/components/navigation/SideBar";

const dmSans = localFont({
  src: [
    { path: "./fonts/dm-sans.woff2", weight: "100 1000", style: "normal" },
    {
      path: "./fonts/dm-sans-italic.woff2",
      weight: "100 1000",
      style: "italic",
    },
  ],
  variable: "--font-dm-sans",
  display: "swap",
});

export const metadata = {
  title: "Next Up",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={dmSans.variable}>
      <body>{children}</body>
    </html>
  );
}
