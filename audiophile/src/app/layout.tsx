import type { Metadata } from "next";
import { Manrope } from "next/font/google";
import "./globals.css";
import { CartProvider } from "../context/CartContext";

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-manrope",
});

export const metadata: Metadata = {
  title: "Audiophile E-commerce",
  description: "Premium Audio Products — Audiophile Store",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${manrope.variable} antialiased bg-gray-50 text-black`}
        suppressHydrationWarning={true}
      >
        <CartProvider>
          {/* Header */}
          <header className="border-b bg-white shadow-sm sticky top-0 z-50">
            <nav className="container mx-auto px-6 h-16 flex items-center justify-between">
              <a
                href="/"
                className="font-bold text-xl hover:text-gray-700 transition-colors"
              >
                Audiophile
              </a>
              <div className="flex items-center gap-6 text-sm font-medium">
                <a
                  href="/cart"
                  className="hover:text-gray-700 transition-colors"
                >
                  Cart
                </a>
                <a
                  href="/checkout"
                  className="hover:text-gray-700 transition-colors"
                >
                  Checkout
                </a>
              </div>
            </nav>
          </header>

          {/* Main Content */}
          <main className="min-h-[70vh] container mx-auto px-6 py-12">
            {children}
          </main>

          {/* Footer */}
          <footer className="border-t bg-white">
            <div className="container mx-auto px-6 py-6 text-sm text-gray-500 text-center">
              © {new Date().getFullYear()} Audiophile — Stage 3 Build
            </div>
          </footer>
        </CartProvider>
      </body>
    </html>
  );
}
