import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import DocsSidebar from "@/components/DocsSidebar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Documentation — Repofolio",
  description: "Quick start, configuration, project customization, and GitHub Topics API reference.",
};

export default function DocsLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-[#0E0E10]">
        <div className="px-4 sm:px-8 lg:px-24 pt-20">
          <div className="flex gap-12 py-8">
            <DocsSidebar />
            <main className="flex-1 min-w-0">{children}</main>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}
