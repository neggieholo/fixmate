// app/layout.tsx
import "./globals.css";
import { headers } from "next/headers";
import { isMobile } from "./landingpagecomponents/mobile/ismobile"
import CookieBanner from "./landingpagecomponents/CookieBanner";
import CookieBannerMobile from "./landingpagecomponents/mobile/MobCookieBanner";
import { Geist, Geist_Mono } from "next/font/google";
import ToastProvider from "./utlis/ToastProvider";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export default async function RootLayout({ children }: { children: React.ReactNode }) {
    const headersList = await headers();
    const userAgent = headersList.get("user-agent") || "";
    const mobileCheck = isMobile(userAgent);
    return (
        <html lang="en">
            <body
                className={`${geistSans.variable} ${geistMono.variable} antialiased bg-base-200 text-base-content`}
            >
                {children}
                {mobileCheck ? <CookieBannerMobile /> : <CookieBanner />}
                <ToastProvider />
            </body>
        </html>
    );
}
