import type { Metadata } from "next";
import { ThemeProvider } from "@/context/ThemeContext";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import "./globals.css";

export const metadata: Metadata = {
  title: "Dimas Ananda | IT Specialist & Software Engineer",
  description: "Portfolio of Dimas Ananda, an IT professional specializing in full-stack software development, network infrastructure, and Web3 applications.",
  keywords: ["Dimas Ananda", "IT Specialist", "Network Engineer", "Software Developer", "Python", "React", "Next.js", "Golang", "Java", "Web3", "Blockchain"],
  authors: [{ name: "Dimas Ananda" }],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://dimasananda.dev",
    title: "Dimas Ananda - Engineering elegant software & resilient networks",
    description: "Explore my case studies on software architecture, network engineering, and decentralized applications.",
    siteName: "Dimas Ananda Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Dimas Ananda | IT Specialist",
    description: "Portfolio of Dimas Ananda, showcasing expertise in network engineering and software development.",
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        {/* We can inject an initial script to prevent flash of wrong theme */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var localTheme = localStorage.getItem('theme');
                  var theme = localTheme || (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
                  if (theme === 'dark' || !localTheme) {
                    document.documentElement.setAttribute('data-theme', 'dark');
                  }
                } catch (e) {}
              })();
            `,
          }}
        />
      </head>
      <body>
        <ThemeProvider>
          <div className="app-container">
            <Navbar />
            <main className="main-content">
              {children}
            </main>
            <Footer />
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
