import React from 'react'
import AddTaskPage from '@/app/dashboardcomponents/AddTask';
import MobAddTaskPage from '@/app/dashboardcomponents/mobile/MobAddTask';
import { headers } from "next/headers";
import { isMobile } from "@/app/landingpagecomponents/mobile/ismobile";



const AddNewSchedulesPage = async () => {
    const headersList = await headers();
    const userAgent = headersList.get("user-agent") || "";
    const mobileCheck = isMobile(userAgent);

    return (
        mobileCheck ? <MobAddTaskPage /> : <AddTaskPage />
    )
}

export default AddNewSchedulesPage