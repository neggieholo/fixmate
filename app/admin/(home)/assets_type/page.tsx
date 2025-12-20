import React from 'react'
import { headers } from "next/headers";
import AssetTypesPage from '@/app/admincomponents/CreateAssetType';
import AssetTypesPageMobile from '@/app/admincomponents/mobile/MobCreateAssetType';
import { isMobile } from '@/app/landingpagecomponents/mobile/ismobile';

const page = async () => {
    const headersList = await headers();
    const userAgent = headersList.get("user-agent") || "";
    const mobileCheck = isMobile(userAgent);
    return (
        mobileCheck ? <AssetTypesPageMobile/> : <AssetTypesPage/>
    )
}

export default page