import type { Metadata, Viewport } from "next";
import {
  Bricolage_Grotesque,
  Plus_Jakarta_Sans,
  JetBrains_Mono,
  Caveat
} from "next/font/google";
import { ScrollRevealProvider } from "@/components/ScrollRevealProvider";
import "./globals.css";

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-bricolage",
  display: "swap"
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-jakarta",
  display: "swap"
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-jetbrains",
  display: "swap"
});

const caveat = Caveat({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-caveat",
  display: "swap"
});

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#FBF8F3" },
    { media: "(prefers-color-scheme: dark)", color: "#0F161F" }
  ]
};

export const metadata: Metadata = {
  title: "Aeron Jhed V. Lachano — Computer Science Student & Software Developer",
  description:
    "Portfolio of Aeron Jhed V. Lachano, a fourth-year Computer Science student at Laguna State Polytechnic University building web applications, mobile apps, 2D games, and data-driven software.",
  keywords: [
    "Aeron Jhed Lachano",
    "Computer Science",
    "Portfolio",
    "Software Developer",
    "Full-Stack Developer",
    "LSPU",
    "OJT",
    "Internship"
  ],
  authors: [{ name: "Aeron Jhed V. Lachano" }],
  creator: "Aeron Jhed V. Lachano",
  openGraph: {
    title: "Aeron Jhed V. Lachano — Software Developer Portfolio",
    description:
      "Fourth-year Computer Science student building web platforms, Flutter mobile apps, 2D games in Godot, and applied data solutions.",
    type: "website",
    locale: "en_US",
    siteName: "Aeron Jhed V. Lachano"
  },
  icons: {
    icon: "/assets/img/favicon.png",
    apple: "/assets/img/apple-touch-icon.png"
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${bricolage.variable} ${jakarta.variable} ${jetbrainsMono.variable} ${caveat.variable}`}
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var params = new URLSearchParams(window.location.search);
                  var qTheme = params.get('theme');
                  var stored = localStorage.getItem('theme');
                  if (qTheme === 'dark' || qTheme === 'light') {
                    document.documentElement.setAttribute('data-theme', qTheme);
                  } else if (stored === 'dark' || stored === 'light') {
                    document.documentElement.setAttribute('data-theme', stored);
                  } else if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
                    document.documentElement.setAttribute('data-theme', 'dark');
                  } else {
                    document.documentElement.setAttribute('data-theme', 'light');
                  }
                } catch (e) {}
              })();
            `
          }}
        />
      </head>
      <body>
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <ScrollRevealProvider />
        <div className="sketch-notebook-margin" aria-hidden="true" />
        {children}
      </body>
    </html>
  );
}
