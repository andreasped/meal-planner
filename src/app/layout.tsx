import type { Metadata } from "next";
import "./globals.css";
import { AppContainer } from "@/components/AppContainer";

export const metadata: Metadata = {
  title: "Meal Planner",
  description: "A simple meal planning application",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <AppContainer>{children}</AppContainer>
      </body>
    </html>
  );
}
