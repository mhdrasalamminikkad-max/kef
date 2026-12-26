import React from "react";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { BreakingNews } from "@/components/breaking-news";
import { BootcampModal } from "@/components/bootcamp-modal";

interface LayoutProps {
  children: React.ReactNode;
}

export function Layout({ children }: LayoutProps) {
  return (
    <div className="min-h-screen flex flex-col bg-[var(--kef-paper)] text-[var(--kef-ink)]">
      <BreakingNews />
      <Header />
      <main id="main" className="flex-1 focus:outline-none" tabIndex={-1}>
        {children}
      </main>
      <Footer />
      <BootcampModal />
    </div>
  );
}
