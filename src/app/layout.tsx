import type { Metadata } from "next";
import { Exo_2 } from "next/font/google";

const exo = Exo_2({
  subsets: ["latin"],
  variable: "--font-exo",
  display: "swap",
  weight: ["400", "600", "700", "800"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  title: { default: "Delivery Force", template: "%s · Delivery Force" },
  description: "Same-day and next-day delivery with live tracking for the U.S. Northwest.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={exo.variable} style={{ margin: 0 }}>{children}</body>
    </html>
  );
}
