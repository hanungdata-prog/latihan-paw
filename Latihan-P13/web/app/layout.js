import "./globals.css";

export const metadata = { title: "Ringkas Buku" };

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  );
}
