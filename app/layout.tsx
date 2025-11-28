import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Link from "next/link";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "OMG Beauty",
  description: "Skincare, cosmetics, and beauty products for you!",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        {/* Navbar */}
        <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md shadow-sm">
          <nav className="max-w-7xl mx-auto flex items-center justify-between px-4 py-3">
            {/* Logo */}
            <Link href="/" className="text-2xl font-bold text-pink-500">
              OMG Beauty
            </Link>

            {/* Menu */}
            <div className="hidden md:flex space-x-6 font-medium text-gray-700">
              <Link href="/products" className="hover:text-pink-500 transition-colors">
                Products
              </Link>
              <Link href="/about" className="hover:text-pink-500 transition-colors">
                About
              </Link>
              <Link href="/contact" className="hover:text-pink-500 transition-colors">
                Contact
              </Link>
            </div>

            {/* Button */}
            <Link
              href="/shop"
              className="btn-primary"
            >
              Shop Now
            </Link>
          </nav>
        </header>

        {/* Page Content */}
        <main className="min-h-screen">{children}</main>

        {/* Footer */}
        <footer className="bg-gray-100 text-gray-600 mt-10">
          <div className="max-w-7xl mx-auto px-4 py-8 grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <h3 className="font-semibold mb-2 text-gray-800">OMG Beauty</h3>
              <p className="text-sm">
                Your trusted beauty partner — skincare, makeup, and more.
              </p>
            </div>
            <div>
              <h3 className="font-semibold mb-2 text-gray-800">Quick Links</h3>
              <ul className="space-y-1 text-sm">
                <li><Link href="/products" className="hover:text-pink-500">Products</Link></li>
                <li><Link href="/about" className="hover:text-pink-500">About</Link></li>
                <li><Link href="/contact" className="hover:text-pink-500">Contact</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-2 text-gray-800">Follow Us</h3>
              <p className="text-sm">Instagram | TikTok | Facebook</p>
            </div>
          </div>
          <div className="text-center text-xs py-4 border-t">
            © {new Date().getFullYear()} OMG Beauty. All rights reserved.
          </div>
        </footer>
      </body>
    </html>
  );
}
