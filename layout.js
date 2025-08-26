
import "./globals.css";

export const metadata = {
  title: "Crispy Chicken UAE — Offers",
  description: "Daily offers and bundles. Order via WhatsApp in one tap.",
  openGraph: {
    title: "Crispy Chicken UAE — Offers",
    description: "Daily offers and bundles. Order via WhatsApp in one tap.",
    images: ["/og.png"],
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: "Crispy Chicken UAE — Offers",
    images: ["/og.png"]
  }
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
