import localFont from "next/font/local";
import "./globals.css";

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

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={dmSans.variable}>
      {/* A plain <title> here instead of `metadata.title`: Next removes and
          re-adds metadata titles on every navigation, so the tab flashed
          the URL mid-animation. The root layout never unmounts, so this
          one stays put. */}
      <head>
        <title>Next Up</title>
      </head>
      {/* Phones: a narrow column for the menu button, then everything else.
          Desktop: sidebar, then two panel columns. */}
      <body className="grid-cols-[auto_1fr] md:grid-cols-[1fr_4fr_4fr]">
        {children}
      </body>
    </html>
  );
}
