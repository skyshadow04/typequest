import type { Metadata } from "next";
import NavigationBar from "@/components/NavigationBar";
import "./globals.css";

export const metadata: Metadata = {
  title: "TypeQuest",
  description: "Typing RPG",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">
        <NavigationBar />
        {children}
      </body>
    </html>
  );
}
