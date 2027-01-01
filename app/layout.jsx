import "./globals.css";

export const metadata = {
  title: "Grok Mobile Chat",
  description: "A simple mobile-friendly chat interface powered by the xAI API."
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}