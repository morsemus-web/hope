import type { Metadata, Viewport } from "next";
import { Fraunces, Hanken_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  axes: ["opsz", "SOFT", "WONK"],
  variable: "--font-fraunces",
  display: "swap",
});

const hanken = Hanken_Grotesk({
  subsets: ["latin"],
  variable: "--font-hanken",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://hopeuniversal.in"),
  title: {
    default: "Hope Universal — Make ur Dreams with us",
    template: "%s · Hope Universal",
  },
  description:
    "A films company empowering futures across acting, directing, producing and writing. Actor's Hope. Director's Hope. Producer's Hope. Writer Hope.",
  keywords: [
    "Hope Universal",
    "films",
    "acting",
    "directing",
    "producing",
    "writing",
    "Mumbai",
    "India",
  ],
  authors: [{ name: "Hope Universal" }],
  openGraph: {
    title: "Hope Universal — Make ur Dreams with us",
    description:
      "Actor's Hope. Director's Hope. Producer's Hope. Writer Hope. Empowering futures, one reel at a time.",
    url: "https://hopeuniversal.in",
    siteName: "Hope Universal",
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Hope Universal — Make ur Dreams with us",
    description:
      "Actor's Hope. Director's Hope. Producer's Hope. Writer Hope.",
  },
};

export const viewport: Viewport = {
  themeColor: "#f2ebdd",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${hanken.variable} ${jetbrains.variable}`}
    >
      <body className="paper-bg grain min-h-screen overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
