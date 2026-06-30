import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Breaking Bug News Lab",
  description: "Laboratorio para romper Core Web Vitals de forma intencional"
};

type RootLayoutProps = {
  children: React.ReactNode;
};

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="es">
      <head>
        <script src="https://cdn.jsdelivr.net/npm/lodash@4.17.21/lodash.min.js"></script>
      </head>
      <body>{children}</body>
    </html>
  );
}
