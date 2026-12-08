import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Yash — Developer & Automation Engineer",
  description:
    "Yash builds Telegram bots, AI tools, and practical automation systems.",
  openGraph: {
    title: "Yash — Developer & Automation Engineer",
    description:
      "Python developer building useful bots, automation, and backend tools.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
