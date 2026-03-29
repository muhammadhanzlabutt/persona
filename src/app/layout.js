import { Outfit, Manrope } from "next/font/google";
import "./globals.css";

const fontOutfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: 'swap',
  weight: ["300", "400", "500", "600", "700", "800", "900"],
});

const fontManrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: 'swap',
  weight: ["200", "300", "400", "500", "600", "700", "800"],
});

export const metadata = {
  title: "User Persona Template",
  description: "High-fidelity User Persona Template Clone",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${fontOutfit.variable} ${fontManrope.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-sans">{children}</body>
    </html>
  );
}


