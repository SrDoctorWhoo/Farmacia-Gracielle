import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "CIELLEFARMA | Em Construção",
  description:
    "A CIELLEFARMA está preparando novidades para você. Em breve, um novo conceito em farmácia de manipulação.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <head>
        <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
