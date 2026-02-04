import type { Metadata, Viewport } from "next";
import { Inter, Source_Code_Pro } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/providers";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { AOSInit } from "@/components/providers/AOSInit";
import GoogleAnalytics from "@/components/GoogleAnalytics";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const sourceCodePro = Source_Code_Pro({
  subsets: ["latin"],
  variable: "--font-code",
});

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#000000" },
  ],
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  title: "Ajay Jeripothula | Project Portfolio",
  description: "Technical Team Lead & Backend Specialist. Expert in Microservices, Node.js, and Cloud Architecture.",
  keywords: ["Software Engineer", "Backend Developer", "Technical Team Lead", "Microservices", "Node.js", "Ajay Jeripothula"],
  authors: [{ name: "Ajay Jeripothula", url: "https://ajayjeripothula.com" }],
  creator: "Ajay Jeripothula",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://ajayjeripothula.com",
    title: "Ajay Jeripothula | Project Portfolio",
    description: "Technical Team Lead & Backend Specialist. View my projects and experience.",
    siteName: "Ajay Jeripothula Portfolio",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Ajay Jeripothula - Technical Team Lead",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Ajay Jeripothula | Project Portfolio",
    description: "Technical Team Lead & Backend Specialist",
    images: ["/og-image.jpg"],
    creator: "@ajayjeripothula",
  },
  icons: {
    icon: "/favicon.ico",
  },
  metadataBase: new URL("https://ajayjeripothula.com"),
  alternates: {
    canonical: "/",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Ajay Jeripothula",
  url: "https://ajayjeripothula.com",
  jobTitle: "Technical Team Lead",
  sameAs: [
    "https://github.com/ajay-jeripothula",
    "https://linkedin.com/in/ajay-jeripothula"
  ]
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className={`${inter.variable} ${sourceCodePro.variable} font-sans antialiased bg-background text-foreground`}>
        <GoogleAnalytics />
        <AOSInit />
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <div className="flex flex-col min-h-screen">
            <Navbar />
            <main className="flex-grow pt-16 md:pt-20">
              {children}
            </main>
            <Footer />
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
