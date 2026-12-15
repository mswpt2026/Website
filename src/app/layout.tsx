import type { Metadata, Viewport } from "next";
import "./globals.css";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#050505",
};

export const metadata: Metadata = {
  title: "TRAIN WITH WALID | Personal Training & Luxury Performance Coaching",
  description:
    "Personalized training. Proven strategies. Real results. Build your strongest self with Coach Walid (@trainwithwalid). Exclusive 1-on-1 personal training, online coaching, body transformation, and strength & conditioning.",
  keywords: [
    "Train With Walid",
    "Walid Personal Trainer",
    "Luxury Fitness Coaching",
    "Body Transformation",
    "Performance Training",
    "Strength and Conditioning",
    "Online Fitness Coaching",
  ],
  openGraph: {
    title: "TRAIN WITH WALID — Build Your Strongest Self",
    description:
      "Personalized training. Proven strategies. Real results. Take control of your fitness journey with Walid.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Inter:wght@300;400;500;600;700&family=Montserrat:ital,wght@0,500;0,600;0,700;0,800;0,900;1,600;1,700;1,800&family=Oswald:wght@500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-obsidian text-white antialiased selection:bg-gold selection:text-obsidian">
        {children}
      </body>
    </html>
  );
}
