import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "운명 (UMG) - 당신의 사주",
  description: "사주와 운세를 통해 당신의 운명을 확인하세요.",
};

import { Footer } from "@/components/layout/Footer";
import { MobileContainer } from "@/components/layout/MobileContainer";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body className={cn(inter.className, "bg-[#050505] min-h-screen")}>
        <MobileContainer>
          <main className="flex-1 bg-background min-h-[calc(100vh-60px)]">
            {children}
          </main>
          <Footer />
        </MobileContainer>
      </body>
    </html>
  );
}
