import type { Metadata } from "next";
import "./globals.css";
import { SiteLayout } from "@/components/layout";

export const metadata: Metadata = {
  title: "On Stage",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko">
      <body>
        <SiteLayout>{children}</SiteLayout>
      </body>
    </html>
  );
}
