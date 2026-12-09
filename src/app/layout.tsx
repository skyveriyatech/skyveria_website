import type { Metadata } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { RouteTransition } from "@/components/RouteTransition";
import { MobileActionBar } from "@/components/MobileActionBar";

const cormorant = Cormorant_Garamond({
  weight: ["500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  subsets: ["latin"],
});

const jakarta = Plus_Jakarta_Sans({
  weight: ["400", "500", "600", "700"],
  variable: "--font-jakarta",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Skyveriya — One Vision. Infinite Value.",
  description:
    "Skyveriya LLP is a creative enterprise in India bringing artists, institutions, and communities together through public art, ArtXoon, TAKSH, and the Art Beyond Contemporary Foundation.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${jakarta.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-white text-ink selection:bg-[#6C7A89] selection:text-white">
        <Navbar />
        <main className="flex-1 overflow-x-clip">
          <RouteTransition>{children}</RouteTransition>
        </main>
        <Footer />
        <MobileActionBar />
      </body>
    </html>
  );
}
