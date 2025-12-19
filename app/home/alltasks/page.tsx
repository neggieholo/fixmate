import React from "react";
import { headers } from "next/headers";
import { isMobile } from "@/app/landingpagecomponents/mobile/ismobile";
import MobileAllTasks from "@/app/dashboardcomponents/mobile/MobAllTasks";
import AllTasks from "@/app/dashboardcomponents/AllTasks";
import { cookies } from "next/headers";
import { Task } from "@/app/utlis/interfaces";

const TasksPage = async () => {
    const headersList = await headers();
    const userAgent = headersList.get("user-agent") || "";
    const mobileCheck = isMobile(userAgent);
    const baseUrl = process.env.NEXT_PUBLIC_BASE_URL;
    
    const cookieStore = await cookies();
    const sessionCookie = cookieStore.get("connect.sid")?.value;
    const res = await fetch(`${baseUrl}/api/tasks`, {
                headers: {
                    cookie: sessionCookie ? `connect.sid=${sessionCookie}` : "",
                },
                cache: "no-store",
            });
        
        const data = await res.json();
        const tasks: Task[] = data.tasks || [];

    return (
        <>
            {mobileCheck ? <MobileAllTasks tasks={tasks} /> : <AllTasks tasks={tasks} />}
        </>
    );
};

export default TasksPage;
