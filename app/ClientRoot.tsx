"use client";

import ThemeProvider from "../provider/themeprovider";
import CivicVoteFooter from "../components/footer";

export default function ClientRoot({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider>
      {children}
      <CivicVoteFooter />
    </ThemeProvider>
  );
}
