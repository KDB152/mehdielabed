import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
    title: "Mehdi El Abed - Technicien en IoT",
    description: "Portfolio de Mehdi El Abed, Technicien en Internet des Objets (IoT), développeur Full-Stack et Mobile",
    keywords: ["IoT", "Développeur", "Full-Stack", "Mobile", "Next.js", "React", "Flutter"],
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="fr">
            <body className={inter.className}>{children}</body>
        </html>
    );
}
