import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Studio Noir | Creative Agency",
  description: "We create digital experiences that inspire",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="antialiased">{children}</body>
    </html>
  );
}
