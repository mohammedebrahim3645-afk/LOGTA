import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "لُقطة | كل قعدة وراها لُقطة",
  description: "اكتشف كنب وأثاث مستعمل بحالة ممتازة وأسعار مناسبة في السعودية. بيع واشتري على لُقطة.",
  applicationName: "LOGTA",
  keywords: ["كنب مستعمل", "أثاث مستعمل", "ركنات", "السعودية", "لُقطة"],
  openGraph: { title: "لُقطة LOGTA", description: "كل قعدة وراها لُقطة", locale: "ar_SA", type: "website" },
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return <html lang="ar" dir="rtl"><body>{children}</body></html>;
}
