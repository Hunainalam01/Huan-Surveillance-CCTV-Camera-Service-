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
            Call our team for a personal consultation regarding your businesses fire and security needs on <span>+92 312 1150574</span>01733 246 990
          </p>
        </div>
        {children}
      </body>
    </html>
  );
}
