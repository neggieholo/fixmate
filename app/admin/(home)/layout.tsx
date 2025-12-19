import { headers } from "next/headers";
import { isMobile } from "@/app/landingpagecomponents/mobile/ismobile";
import AdminSideBar from "@/app/admincomponents/adminSideBar";
import AdminTopBar from "@/app/admincomponents/AdminTopBar";
import AdminMobTopBar from "@/app/admincomponents/mobile/AdminMobTopBar";
import AdminBottomNav from "@/app/admincomponents/mobile/AdminMobBottomNav";
import { UserProvider } from "@/app/utlis/UserContext";

export default async function HomeLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const headersList = await headers();
    const userAgent = headersList.get("user-agent") || "";
    const mobileCheck = isMobile(userAgent);

    return (
        <UserProvider>
            {!mobileCheck ? (
                // ✅ Desktop / large screen layout
                <div className="flex h-screen bg-base-200 overflow-hidden">
                    {/* Sidebar (fixed height, not scrollable) */}
                    <AdminSideBar />

                    {/* Main content area */}
                    <div className="flex flex-col flex-1">
                        {/* TopBar (fixed at top, not scrollable) */}
                        <AdminTopBar />

                        {/* Scrollable content area */}
                        <main className="flex-1 overflow-y-auto p-6 space-y-6 bg-base-200">
                            {children}
                        </main>
                    </div>
                </div>
            ) : (
                // ✅ Mobile layout
                <div className="min-h-screen flex flex-col relative bg-base-100">
                    <AdminMobTopBar />

                    {/* Main content area */}
                    <main className="flex-1 overflow-y-auto p-4 space-y-5 pb-24">
                        {children}
                    </main>

                    <AdminBottomNav />
                </div>
            )}
        </UserProvider>
    );
}
