import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ShopStyle | Boutique en ligne",
  description:
    "Boutique e-commerce moderne avec panier, favoris, checkout et suivi de commandes.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <body className="antialiased">{children}</body>
    </html>
  );
}
