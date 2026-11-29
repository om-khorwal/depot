import type { Metadata } from "next";
import { Fraunces, Work_Sans } from "next/font/google";
import "./globals.css";
import ConceptBanner from "@/components/layout/ConceptBanner";
import Header from "@/components/layout/Header";

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  style: ["normal", "italic"],
  weight: ["400", "500", "600"],
});

const workSans = Work_Sans({
  variable: "--font-work-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
});

export const metadata: Metadata = {
  title: "Depot Eatery — Good food. Better times.",
  description:
    "An independent concept redesign for Depot Eatery, 86 Federal Street, Auckland. Fast, fun and fresh — seasonal food, charcoal cooking, and good times around the table.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${workSans.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <div className="fixed top-0 left-0 w-full z-40 flex flex-col">
          <ConceptBanner />
          <Header />
        </div>
        {children}
      </body>
    </html>
  );
}
