import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { GoogleAnalytics } from "@next/third-parties/google";

const inter = Inter({ subsets: ["latin"] });

const title = "Could you accept my PR?";
const description =
  "Explore pull request merge times, active maintainers, and review patterns for a GitHub repository.";

export const metadata: Metadata = {
  metadataBase: new URL("https://could-you-accept-my-pr.com"),
  title,
  description,
  openGraph: {
    type: "website",
    siteName: title,
    title,
    description,
    url: "./",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <main className="flex flex-col min-h-screens justify-between items-center p-8 md:p-12">
          {children}
        </main>
        <GoogleAnalytics gaId="G-Y1ZMMP4VNW" />
      </body>
    </html>
  );
}
