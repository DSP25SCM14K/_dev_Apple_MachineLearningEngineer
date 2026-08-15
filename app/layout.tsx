import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const sans = Geist({ variable: "--font-sans", subsets: ["latin"] });
const mono = Geist_Mono({ variable: "--font-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Dev Kumar — Machine Learning Engineer",
  description: "End-to-end machine learning systems that turn complex signals into dependable decisions.",
  metadataBase: new URL("https://dsp25scm14k.github.io/_dev_Apple_MachineLearningEngineer/"),
  openGraph: { title: "Dev Kumar — Machine Learning Engineer", description: "Models matter. Outcomes matter more.", images: ["og.png"] },
  icons: { icon: "favicon.svg" },
};

export const viewport: Viewport = { themeColor: "#07090e", colorScheme: "dark" };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en"><body className={`${sans.variable} ${mono.variable}`}>{children}</body></html>; }
