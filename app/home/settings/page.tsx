import React from "react";
import { headers } from "next/headers";
import { isMobile } from "@/app/landingpagecomponents/mobile/ismobile";
import Settings from "@/app/dashboardcomponents/Settings";
import MobileSettings from "@/app/dashboardcomponents/mobile/MobSettings";
import { cookies } from "next/headers";
import { User } from "@/app/utlis/interfaces";

const SettingsPage = async () => {
    const headersList = await headers();
    const userAgent = headersList.get("user-agent") || "";
    const mobileCheck = isMobile(userAgent);
    const baseUrl = process.env.NEXT_PUBLIC_BASE_URL;
    
    const cookieStore = await cookies();
    const sessionCookie = cookieStore.get("connect.sid")?.value;
    const res = await fetch(`${baseUrl}/api/auth/user`, {
        headers: {
          cookie: sessionCookie ? `connect.sid=${sessionCookie}` : "",
        },
        cache: "no-store",
      });
    
          const data = await res.json();
          const user: User = data || null;

    return (
        <>
            {mobileCheck ? <MobileSettings user={user} /> : <Settings user={user}/>}
        </>
    );
};

export default SettingsPage;
