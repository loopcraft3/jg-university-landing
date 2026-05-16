import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "JG University — Shape Your Future",
  description:
    "JG University is a New Age Tech-Driven University offering future-ready programmes in Management, Commerce, Computing, Engineering, and more. UGC approved. Ahmedabad, Gujarat.",
  keywords: "JG University, MBA, BBA, BCA, MCA, B.Tech, Ahmedabad, Gujarat, University",
  openGraph: {
    title: "JG University — Shape Your Future",
    description: "A New Age Tech-Driven University for tomorrow's leaders.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Syne:wght@400;500;600;700;800&family=Manrope:wght@300;400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  );
}
