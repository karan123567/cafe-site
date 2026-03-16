import "./globals.css";

export const metadata = {
  title: "Volta Café | Specialty Coffee, Notting Hill",
  description: "Specialty coffee roasted in-house. Sourced direct from farms we trust. Visit us in Notting Hill, London.",
  keywords: ["specialty coffee", "cafe", "espresso", "Notting Hill", "London", "pour over", "cold brew"],
  openGraph: {
    title: "Volta Café | Specialty Coffee",
    description: "Every cup, with care. In-house roastery, direct trade beans, Notting Hill London.",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400;1,600;1,700&family=DM+Sans:wght@200;300;400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}