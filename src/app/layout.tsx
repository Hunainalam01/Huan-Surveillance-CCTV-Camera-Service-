import Footer from "./components/Footer";
import Navbar from "./components/Navbar";
import "./globals.css";






export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body >
        <div className="hidden lg:block items-center justify-center bg-[#4caf50] text-white text-center py-2">
          <p>
            Call our team for a personal consultation regarding your businesses fire and security needs on <span className="underline font-semibold">+92 344 3733996</span>
          </p>
        </div>
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
