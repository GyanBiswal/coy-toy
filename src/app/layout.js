import "./globals.css";

export const metadata = {
  title: "Coy Discover",
  description: "Swipe-based Discover tab for Coy",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-white text-coy-ink antialiased">
        {children}
      </body>
    </html>
  );
}