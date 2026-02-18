import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { AlwaysWorksBusinessProvider } from "./context/AlwaysWorksBusiness";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Business Supplies - DEMO",
  description: "MVP that looks good",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>
        {/* This provider ALWAYS works */}
        <AlwaysWorksBusinessProvider>
          <div className="min-h-screen bg-gray-50">
            {/* Simple header */}
            <header className="bg-white shadow">
              <div className="container mx-auto px-4 py-4">
                <div className="flex justify-between items-center">
                  <div className="flex items-center">
                    <div className="text-2xl mr-3">🏢</div>
                    <h1 className="text-xl font-bold">Business Supplies DEMO</h1>
                  </div>
                  <div className="text-sm bg-blue-100 text-blue-800 px-3 py-1 rounded-full">
                    BUS-DEMO-001
                  </div>
                </div>
              </div>
            </header>
            
            {/* Main content */}
            <main className="container mx-auto px-4 py-8">
              {children}
            </main>
            
            {/* Simple footer */}
            <footer className="bg-gray-800 text-white py-6 mt-12">
              <div className="container mx-auto px-4 text-center">
                <p>Demo MVP - All features working</p>
                <p className="text-sm text-gray-400 mt-2">Business ID: BUS-DEMO-001 | Status: ACTIVE</p>
              </div>
            </footer>
          </div>
        </AlwaysWorksBusinessProvider>
      </body>
    </html>
  );
}
