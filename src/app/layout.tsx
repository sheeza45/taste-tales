import "./globals.css";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-orange-50 text-gray-900">
        <header className="bg-orange-600 text-white p-4">
          <h1 className="text-2xl font-bold">🍲 My Recipe Book</h1>
        </header>
        <main className="max-w-5xl mx-auto p-6">{children}</main>
      </body>
    </html>
  );
}
