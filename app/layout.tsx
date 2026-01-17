import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Bizzio - Voice-Powered Marketing for Micro-Businesses",
  description: "Marketing as simple as speaking. Transform your voice into multi-platform marketing campaigns in 60 seconds.",
  icons: {
    icon: "/logo.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}

