import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Sora } from "next/font/google";
import "./globals.css";
import { Footer, Header } from "@/components/Chrome";
import { ToastProvider } from "@/components/ui";

const sora = Sora({ variable: "--font-sora", subsets: ["latin"] });
const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });
const mono = JetBrains_Mono({ variable: "--font-mono-jb", subsets: ["latin"], weight: ["400", "500"] });

export const metadata: Metadata = {
  // Vercel sets this env var, so og:image becomes an absolute URL automatically after deploy
  metadataBase: new URL(process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000"),
  title: "Watchpost Security | AI-Verified CCTV & 24/7 Monitoring",
  description: "AI video security for homes and businesses: smart cameras, human-verified alerts and 24/7 live monitoring. Build your system online in minutes.",
  openGraph: { title: "Watchpost Security", description: "See everything. Miss nothing.", images: ["/og.png"] },
  icons: { icon: "/favicon.svg" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${sora.variable} ${inter.variable} ${mono.variable} antialiased`}>
      <body className="flex min-h-screen flex-col font-sans">
        <ToastProvider>
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
        </ToastProvider>
      </body>
    </html>
  );
}
