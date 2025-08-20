import type { Metadata } from "next";
import { Roboto_Mono } from "next/font/google";
import "./globals.css";

const roboto_Mono = Roboto_Mono({
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "DTI-SAU wow wow wow",
  description: "WEBSITE FOR DTI-SAU WOW WOW WOW",
  keywords: [
    "DTI-SAU",
    "wow wow wow",
    "website",
    "nextjs",
    "react",
    "typescript",
    "font",
    "geist",
  ],
  icons: {
    icon: [
      {
        url: "next.svg",
        type: "image/svg+xml",
      },
    ],
  },
  authors: [
    {
      name: "MIXThanakorn",
      url: "https://github.com/MIXThanakorn",
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={roboto_Mono.className}>{children}</body>
    </html>
  );
}
