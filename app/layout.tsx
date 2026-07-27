import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Vale o Investimento? — Simule o retorno do seu equipamento",
  description: "Descubra quantas vendas ou serviços você precisa realizar e em quanto tempo seu investimento poderia se pagar.",
  openGraph: {
    title: "Vale o Investimento?",
    description: "Estime quantas vendas ou serviços e quanto tempo seriam necessários para recuperar o valor de um equipamento profissional.",
    type: "website",
    locale: "pt_BR",
    images: [{ url: "/og-vale-o-investimento.png", width: 1200, height: 630, alt: "Em quanto tempo vai se pagar?" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Vale o Investimento?",
    description: "Uma projeção simples para a compra do seu equipamento profissional.",
    images: ["/og-vale-o-investimento.png"],
  },
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
