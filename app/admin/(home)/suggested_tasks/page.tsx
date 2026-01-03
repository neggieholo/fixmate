import React from 'react'
import { headers } from "next/headers";
import TasksPage from '@/app/admincomponents/CreateSuggestedTask';
import MobTasksPage from '@/app/admincomponents/mobile/MobCreateSuggestedTasks';
import { isMobile } from '@/app/landingpagecomponents/mobile/ismobile';

const page = async () => {
    const headersList = await headers();
    const userAgent = headersList.get("user-agent") || "";
    const mobileCheck = isMobile(userAgent);
    return (
       mobileCheck ? <MobTasksPage/> : <TasksPage/>
    )
}

export default page