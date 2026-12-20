import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "لُقطة | كل قعدة وراها لُقطة",
  description: "لُقطة — سوق الكنب والأثاث المستعمل في السعودية. اكتشف اختيارات تناسب ذوقك وميزانيتك، أو اعرض أثاثك للبيع بسهولة.",
  applicationName: "LOGTA",
  keywords: ["كنب مستعمل", "أثاث مستعمل", "ركنات", "السعودية", "لُقطة"],
  openGraph: { title: "لُقطة LOGTA", description: "كل قعدة وراها لُقطة", locale: "ar_SA", type: "website" },
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return <html lang="ar" dir="rtl"><body>{children}</body></html>;
}
