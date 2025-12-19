import React from 'react'
import { headers } from "next/headers";
import AdminLoginPage from '@/app/admincomponents/AdminLogin';
import AdminMobLogin from '@/app/admincomponents/mobile/AdminMobLogin';
import { isMobile } from '@/app/landingpagecomponents/mobile/ismobile';

const page = async () => {
    const headersList = await headers();
    const userAgent = headersList.get("user-agent") || "";
    const mobileCheck = isMobile(userAgent);
    return (
        <>
            {mobileCheck ? <AdminMobLogin /> : <AdminLoginPage />}
        </>
    )
}

export default page