import "@/styles/globals.css";


export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ja">
      <body className="text-gray-900 bg-gray-100">
        {children}
      </body>
    </html>
  );
}
