import React from "react";
import { headers } from "next/headers";
import { isMobile } from "@/app/landingpagecomponents/mobile/ismobile";
import AllSchedules from "@/app/dashboardcomponents/AllSchedules";
import MobAllSchedules from "@/app/dashboardcomponents/mobile/MobAllSchedules";
import { cookies } from "next/headers";
import { Schedule } from "@/app/utlis/interfaces";


const AllSchedulesPage = async () => {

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
            {mobileCheck ? <MobAllSchedules schedules={schedules} /> : <AllSchedules schedules={schedules} />}
        </>
    );
};

export default AllSchedulesPage;
