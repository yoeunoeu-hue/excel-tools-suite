import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Excel Tools Suite",
  description: "A collection of utilities to make your Excel tasks easier.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  );
}
