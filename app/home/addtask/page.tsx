import React from 'react'
import AddTaskPage from '@/app/dashboardcomponents/AddTask';
import MobAddTaskPage from '@/app/dashboardcomponents/mobile/MobAddTask';
import { cookies, headers } from "next/headers";
import { Asset } from "@/app/utlis/interfaces";
import { isMobile } from "@/app/landingpagecomponents/mobile/ismobile";



const AddNewSchedulesPage = async () => {
    const headersList = await headers();
    const userAgent = headersList.get("user-agent") || "";
    const mobileCheck = isMobile(userAgent);
    const baseUrl = process.env.NEXT_PUBLIC_BASE_URL;

    // Fetch all assets (SSR)
    const cookieStore = await cookies();
    const sessionCookie = cookieStore.get("connect.sid")?.value;
    const res = await fetch(`${baseUrl}/api/assets`, {
        headers: {
            cookie: sessionCookie ? `connect.sid=${sessionCookie}` : "",
        },
        cache: "no-store",
    });

    const data = await res.json();
    const assets: Asset[] = data.assets || [];

    return (
        mobileCheck ? <MobAddTaskPage assets={assets} /> : <AddTaskPage assets={assets} />
    )
}

export default AddNewSchedulesPage