"use client";
import type { Metadata } from "next";
import ClientRoot from "./ClientRoot";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Common/Navbar";
import { ThemeProvider as MuiThemeProvider } from '@mui/material/styles';
import { theme } from "@/provider/theme";
import HowCivicVoteHelpsYou from "@/components/Common/howcard/how";
import CivicVoteFooter from "@/components/footer";
import SourcePolicy from "@/components/sourcepolicy";
import AgeGate from "@/components/Common/notification/AgeGate";
import LogoutToast from "@/components/Common/notification/LogoutToast";








const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});




export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <MuiThemeProvider theme={theme}>
          

          <div>
            <AgeGate>
            <Navbar />
           
            <main>{children}</main>
            <CivicVoteFooter />
            <LogoutToast />
            </AgeGate> 
            {/* <CandidateDetails /> */}
            {/* <ElectionDetails /> */}
            {/* <UserDashboard /> */}
          

          </div>
          


        </MuiThemeProvider>
      </body>
    </html>
  );
}