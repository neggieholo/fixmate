import React from 'react'
import { headers } from "next/headers";
import CreateAssetCategory from '@/app/admincomponents/CreateAssetsCategory';
import CreateAssetCategoryMobile from '@/app/admincomponents/mobile/MobCreateAssetsCat';
import { isMobile } from '@/app/landingpagecomponents/mobile/ismobile';

const page = async () => {
    const headersList = await headers();
    const userAgent = headersList.get("user-agent") || "";
    const mobileCheck = isMobile(userAgent);
    return (
        <>
            {mobileCheck ? <CreateAssetCategoryMobile/> : <CreateAssetCategory/>}
        </>
    )
}

export default page