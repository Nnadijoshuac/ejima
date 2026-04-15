import type { Metadata } from "next";
import { Inter, Sniglet } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  variable: "--font-inter",
  display: "swap",
});

const sniglet = Sniglet({
  subsets: ["latin"],
  weight: ["400", "800"],
  variable: "--font-sniglet",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Ejima — Think, Plan, and Track All in One Place",
  description:
    "Ejima helps you efficiently manage your tasks, notes, and reminders to boost productivity. 100+ integrations with tools you already love.",
  keywords: ["task management", "productivity", "planner", "reminders", "team collaboration"],
  authors: [{ name: "Ejima" }],
  openGraph: {
    title: "Ejima — Think, Plan, and Track All in One Place",
    description: "Efficiently manage your tasks and boost productivity.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${sniglet.variable}`}>
      <body>{children}</body>
    </html>
  );
}
