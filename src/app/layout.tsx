import type { Metadata } from "next";
import { Playfair_Display, Outfit } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Northern Escape | Premium Luxury Travel to Northern Pakistan",
  description: "Experience the majestic valleys of Hunza, Skardu, Fairy Meadows, and beyond. Northern Escape offers cinematic, luxury travel packages and custom itineraries for adventurers seeking the extraordinary.",
  keywords: "Pakistan travel, Hunza Valley, Skardu, Fairy Meadows, luxury travel Pakistan, northern areas, tour packages Pakistan",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var savedTheme = localStorage.getItem('theme');
                  if (savedTheme === 'dark') {
                    document.documentElement.classList.add('dark');
                  } else {
                    document.documentElement.classList.remove('dark');
                  }
                } catch (e) {}
              })();
            `,
          }}
        />
      </head>
      <body
        className={`${outfit.variable} ${playfair.variable} antialiased bg-dark-bg text-slate-100 font-sans`}
      >
        {children}
      </body>
    </html>
  );
}
