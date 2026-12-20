import { Fira_Code, Radio_Canada_Big, Red_Hat_Text } from "next/font/google";
import { business } from "@/data/paraiso";
import "./globals.css";

const display = Red_Hat_Text({ subsets: ["latin"], weight: "700", variable: "--red-hat" });
const body = Radio_Canada_Big({ subsets: ["latin"], variable: "--radio" });
const mono = Fira_Code({ subsets: ["latin"], weight: "500", variable: "--fira" });

export const metadata = { title: business.name };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" data-scroll-behavior="smooth" className={`${display.variable} ${body.variable} ${mono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
