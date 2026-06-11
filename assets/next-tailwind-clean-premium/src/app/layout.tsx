import type { Metadata } from "next";
import type { CSSProperties, ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "Clean Premium Web",
  description: "A clean premium web experience with a fluid glass header.",
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en">
      <body
        className="font-sans antialiased"
        style={
          {
            "--font-clean":
              '"Inter", "SF Pro Display", "SF Pro Text", "Helvetica Neue", "Segoe UI Variable Display", system-ui, sans-serif',
          } as CSSProperties
        }
      >
        {children}
      </body>
    </html>
  );
}
