import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "@styles/styles.css";
import "@styles/CKGlobal.css";
import Navbar from "@components/layout/Navbar";
import Footer from "@components/layout/Footer";
import FloatingButtons from "@components/layout/FloatingButtons";
import { SEOProps } from "@assets/props/PropsConfig";
import { LocalFindById } from "@components/items/Handle";
import { find } from "@config/lib/api";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
});

export async function generateMetadata(): Promise<Metadata> {
  const Config = await find("Config");
  const SEOmetaTag: SEOProps = LocalFindById(Config, "SEOconfig");
  return {
    description: SEOmetaTag?.Description,
    keywords: SEOmetaTag?.Keyword,
    title: SEOmetaTag?.Title,
  };
}

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const Config = await find("Config");

  return (
    <html lang="vi">
      <body
        className={`${inter.variable} ${playfair.variable} font-sans bg-gray-50 text-dark scroll-smooth`}
      >
        <Navbar Config={Config} />
        <main className="">{children}</main>
        <FloatingButtons Config={Config} />
        <Footer Config={Config} />
      </body>
    </html>
  );
}
