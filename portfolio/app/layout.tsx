import type { Metadata } from "next";
import { DM_Mono, Outfit, Syne } from "next/font/google";
import "./globals.css";

const syne = Syne({
  subsets: ["latin"],
  variable: "--font-syne",
  weight: ["400", "600", "700", "800"],
});

const dmMono = DM_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  weight: ["300", "400"],
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  weight: ["300", "400", "500"],
});

export const metadata: Metadata = {
  title: "Sanskruti Varade — Software Engineer & Cybersecurity Researcher",
  description:
    "Fast builder. Sharp thinker. Zero tolerance for mediocrity. Software Engineer specializing in Cybersecurity and Cloud.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${syne.variable} ${dmMono.variable} ${outfit.variable}`}>
        {children}
      </body>
    </html>
  );
}