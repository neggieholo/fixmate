import React from 'react'
import { headers } from "next/headers";
import AssetTypesPage from '@/app/admincomponents/CreateAssetType';
import { isMobile } from '@/app/landingpagecomponents/mobile/ismobile';

const page = async () => {
    const headersList = await headers();
    const userAgent = headersList.get("user-agent") || "";
    const mobileCheck = isMobile(userAgent);
    return (
        <AssetTypesPage/>
    )
}

export default page