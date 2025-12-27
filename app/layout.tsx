import type { Metadata } from "next";
import { Lexend } from "next/font/google";
import "./globals.css";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { ThemeProvider } from "../components/ThemeProvider";
import { GoogleAnalytics } from '@next/third-parties/google';

const lexend = Lexend({
  subsets: ["latin"],
  variable: "--font-lexend",
});

export const metadata: Metadata = {
  title: "Tran Danh Loc - Portfolio",
  description: "Product Manager | Builder",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${lexend.variable} antialiased bg-background text-foreground font-sans`}
      >
        <ThemeProvider
            attribute="class"
            defaultTheme="system"
            enableSystem
            disableTransitionOnChange
          >
          <Header />
          <div className="pt-20">
              {children}
          </div>
          <Footer />
        </ThemeProvider>
      </body>
      <GoogleAnalytics gaId="G-VHFRQZWCRE" />
    </html>
  );
}
