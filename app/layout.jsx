import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Holidify | Clone",
  description: "A holiday booking app",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`bg-white text-black h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <Navbar />
        <div>
          {children}
        </div>
        <Footer />
      </body>
    </html>
  );
}
