import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AgreeProto — նախատիպ",
  description: "Ֆերմերային հայտարարությունների մարքեթփլեյսի նախատիպ",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="hy">
      <body>{children}</body>
    </html>
  );
}
