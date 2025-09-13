import { Inter, Lusitana } from "next/font/google";

// If loading a variable font, you don't need to specify the font weight

export const inter = Inter({ subsets: ["latin"] });

export const lusitana = Lusitana({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-lusitana",
});