import "./globals.css";
import { Inter } from "next/font/google";
import ThemeBootstrap from "./components/ThemeBootstrap";
import AppShell from "./components/AppShell";

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "Medical Practice Management",
  description: "Professional medical practice management system",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${inter.className} antialiased`}>
        <ThemeBootstrap />
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}
