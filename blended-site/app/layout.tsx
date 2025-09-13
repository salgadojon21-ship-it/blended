export const metadata = {
  title: "BLENDED — Barber‑Engineered Haircare",
  description: "Virtual consultation + products",
};

import "./globals.css";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
