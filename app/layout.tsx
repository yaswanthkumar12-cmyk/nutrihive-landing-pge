import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "NutriHive — Expert Nutrition, Delivered",
  description:
    "Get personalized diet plans from certified nutritionists, and have every meal freshly prepared and delivered to your door.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
