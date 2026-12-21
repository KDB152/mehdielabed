import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
    title: "Mehdi El Abed",
    description: "Mehdi El Abed, étudiant en Master de Recherche en Informatique (Systèmes Pervasifs Intelligents) à Sousse. Projets IoT, web et mobile.",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="fr">
            <body>{children}</body>
        </html>
    );
}
