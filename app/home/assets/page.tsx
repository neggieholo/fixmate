import React from "react";
import { headers } from "next/headers";
import { isMobile } from "@/app/landingpagecomponents/mobile/ismobile";
import Assets from "@/app/dashboardcomponents/Assets";
import MobileAssets from "@/app/dashboardcomponents/mobile/MobAssets";

const AssetsPage = async () => {
    const headersList = await headers();
    const userAgent = headersList.get("user-agent") || "";
    const mobileCheck = isMobile(userAgent);

    return (
        <>
            {mobileCheck ? <MobileAssets /> : <Assets />}
        </>
    );
};

export default AssetsPage;
