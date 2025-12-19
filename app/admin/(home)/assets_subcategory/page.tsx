import React from 'react'
import { headers } from "next/headers";
import AssetSubcategoriesPage from '@/app/admincomponents/CreateSubcategory';
import AssetSubcategoriesPageMobile from '@/app/admincomponents/mobile/MobCreateSubcategory';
import { isMobile } from '@/app/landingpagecomponents/mobile/ismobile';

const page = async () => {
    const headersList = await headers();
    const userAgent = headersList.get("user-agent") || "";
    const mobileCheck = isMobile(userAgent);
    return (
        <>
            {mobileCheck ? <AssetSubcategoriesPageMobile/> : <AssetSubcategoriesPage/>}
        </>
    )
}

export default page