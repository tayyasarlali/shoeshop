import "./globals.css";

import Footer from "./components/footer";
import Navbar from "./components/navbar";


export const metadata = {
  title: "Shoes Shop",
  description: "Official shoes shop website built with Next.js",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="flex flex-col min-h-screen">
        <Navbar />
        <main className="container flex-grow mx-auto px-4 py-8">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
