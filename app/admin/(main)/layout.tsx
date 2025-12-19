import "../../globals.css";
import AdminNavbar from "@/app/admincomponents/AdminNavbar";
import AdminMobileNavbar from "@/app/admincomponents/mobile/AdminMobNavbar";
import { headers } from "next/headers";
import { isMobile } from "@/app/landingpagecomponents/mobile/ismobile";


export default async function MainLayout({ children }: { children: React.ReactNode }) {
    // ✅ Await headers() because it’s async now
    const headersList = await headers();
    const userAgent = headersList.get("user-agent") || "";
    const mobileCheck = isMobile(userAgent);

    return (
        <div className="flex flex-col bg-base-200 min-h-screen">
            {mobileCheck ? <AdminMobileNavbar /> : <AdminNavbar />}
            <main>{children}</main>
        </div>
    );
}
