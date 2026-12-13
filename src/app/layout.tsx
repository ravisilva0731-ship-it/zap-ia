import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ZAP IA — Atendimento inteligente",
  description: "Seu atendimento. Sua inteligência artificial. Seu negócio.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="pt-BR"><body>{children}</body></html>;
}
