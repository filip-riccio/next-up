import "./globals.css";

export const metadata = {
  title: "Next Up",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
