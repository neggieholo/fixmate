import React from 'react'
import { headers } from "next/headers";
import TaskCategoriesPage from '@/app/admincomponents/CreateTaskCategory';
import MobileTaskCategoriesPage from '@/app/admincomponents/mobile/MobCreateTaskCat';
import { isMobile } from '@/app/landingpagecomponents/mobile/ismobile';

const page = async () => {
    const headersList = await headers();
    const userAgent = headersList.get("user-agent") || "";
    const mobileCheck = isMobile(userAgent);
    return (
       mobileCheck ? <MobileTaskCategoriesPage /> : <TaskCategoriesPage />
    )
}

export default page