import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Toaster } from "sonner";
import { WalletContextProvider } from "@/components/providers/WalletContextProvider";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Veyra | Predict. Prove. Profit.",
  description: "Solana-powered prediction market platform where your forecasting skill becomes your reputation.",
  keywords: ["Solana", "Prediction Market", "Crypto", "Web3", "Forecasting", "Veyra"],
  openGraph: {
    type: "website",
    title: "Veyra | Predict. Prove. Profit.",
    description: "Solana-powered prediction market platform where your forecasting skill becomes your reputation.",
    siteName: "Veyra",
    url: "https://veyra.app",
    images: [
      {
        url: "https://veyra.app/og-image.png",
        width: 1200,
        height: 630,
        alt: "Veyra Platform Preview",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Veyra | Predict. Prove. Profit.",
    description: "Solana-powered prediction market platform where your forecasting skill becomes your reputation.",
    images: ["https://veyra.app/og-image.png"],
  },
};

import { ThemeProvider } from "@/components/providers/ThemeProvider";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className={`${inter.variable} ${outfit.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-background text-foreground transition-colors duration-300">
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          <WalletContextProvider>
            <TooltipProvider>{children}</TooltipProvider>
            <Toaster theme="system" position="bottom-right" />
          </WalletContextProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
