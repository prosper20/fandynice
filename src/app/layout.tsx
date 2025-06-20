import type { Metadata } from "next";
import { Rubik } from "next/font/google";
import "./globals.css";
import { UserProvider } from "@/context/userContext";
import { Toaster } from "sonner";
import ClientProvider from "./ClientProvider";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const inter = Rubik({ subsets: ["latin"], weight: ["400", "500", "700"] });

export const metadata: Metadata = {
  title: "Fandynice | Smart Home, ICT & Electrical Solutions",
  description: "Fandynice delivers cutting-edge smart home automation, ICT infrastructure, and professional electrical engineering services to elevate modern living and working spaces.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
 
  return (
    <html lang="en">
      <head>
        <link rel="icon" type="image/png" href="/favicon-96x96.png" sizes="96x96" />
        <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
        <link rel="shortcut icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
        <meta name="apple-mobile-web-app-title" content="Fandynice" />
        <link rel="manifest" href="/site.webmanifest" />
      </head>
      <body className={inter.className}>
        <UserProvider>
          <ClientProvider>
            {children}
          </ClientProvider>
        </UserProvider>
        <Toaster richColors />
      </body>
    </html>
  );
}