import React from "react";
import { headers } from "next/headers";
import { isMobile } from "@/app/landingpagecomponents/mobile/ismobile";
import Schedules from "@/app/dashboardcomponents/Schedules";
import MobileSchedules from "@/app/dashboardcomponents/mobile/MobSchedules";
import { cookies } from "next/headers";
import { Schedule } from "@/app/utlis/interfaces";


const SchedulesPage = async () => {

    const headersList = await headers();
    const userAgent = headersList.get("user-agent") || "";
    const mobileCheck = isMobile(userAgent);
    const baseUrl = process.env.NEXT_PUBLIC_BASE_URL;

    const cookieStore = await cookies();
    const sessionCookie = cookieStore.get("connect.sid")?.value;
    const res = await fetch(`${baseUrl}/api/schedules`, {
              headers: {
                  cookie: sessionCookie ? `connect.sid=${sessionCookie}` : "",
              },
              cache: "no-store",
          });
      
        const data = await res.json();
        const schedules: Schedule[] = data.schedules || [];
        // console.log('Schedules:', schedules);

    return (
        <>
            {mobileCheck ? <MobileSchedules schedules={schedules} /> : <Schedules schedules={schedules} />}
        </>
    );
};

export default SchedulesPage;
