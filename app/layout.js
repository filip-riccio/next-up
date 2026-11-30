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
    // --visible-panels: how many panels fit side by side (see panels.css).
    // It's on <html> so the panel slide-out animations can read it too.
    <html
      lang="en"
      className={`${dmSans.variable} [--visible-panels:1] md:[--visible-panels:2]`}
    >
      {/* A plain <title> here instead of `metadata.title`: Next removes and
          re-adds metadata titles on every navigation, so the tab flashed
          the URL mid-animation. The root layout never unmounts, so this
          one stays put. */}
      <head>
        <title>Next Up</title>
      </head>
      {/* Phones: a narrow column for the menu button, then everything else.
          Desktop: sidebar (never narrower than 10rem, so the logo and
          the user's name fit), then two panel columns. */}
      <body className="grid-cols-[auto_1fr] md:grid-cols-[minmax(10rem,1fr)_4fr_4fr]">
        {children}
      </body>
    </html>
  );
}
