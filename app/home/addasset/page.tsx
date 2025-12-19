import React from "react";
import { headers } from "next/headers";
import { isMobile } from "@/app/landingpagecomponents/mobile/ismobile";
import AddAssetForm from "@/app/dashboardcomponents/AddAsset";
import MobileAddAsset from "@/app/dashboardcomponents/mobile/MobAddAsset";

const AddAssetsPage = async () => {
    const headersList = await headers();
    const userAgent = headersList.get("user-agent") || "";
    const mobileCheck = isMobile(userAgent);

    return (
        <>
            {mobileCheck ? <MobileAddAsset /> : <AddAssetForm />}
        </>
    );
};

export default AddAssetsPage;
