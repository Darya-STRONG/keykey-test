import type { Metadata } from "next";
import { Inter, Unbounded } from "next/font/google";
import "./globals.scss";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "600", "700"]
});

const unbounded = Unbounded({
  subsets: ["latin"],
  weight: ["400", "900"],
  variable: "--font-unbounded"
});

export const metadata: Metadata = {
  title: "Тестове завдання | KeyKey",
  description: "Адаптивна верстка згідно макету та гайдів компанії"
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="uk">
      <body className={`${inter.className} ${unbounded.variable}`}>{children}</body>
    </html>
  );
}

