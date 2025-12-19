import { cookies, headers } from "next/headers";
import UpdateAssetPage from "@/app/dashboardcomponents/AssetsUpdate";
import MobUpdateAssetPage from "@/app/dashboardcomponents/mobile/MobUpdateAsset";
import { Asset } from "@/app/utlis/interfaces";
import { isMobile } from "@/app/landingpagecomponents/mobile/ismobile";

const baseUrl = process.env.NEXT_PUBLIC_BASE_URL;

export default async function UpdateAsset({ params }: { params: { id: string } }) {
    const { id } = await params;
    const headersList = await headers();
    const userAgent = headersList.get("user-agent") || "";
    const mobileCheck = isMobile(userAgent);

    const cookieStore = await cookies();
    const sessionCookie = cookieStore.get("connect.sid")?.value;

    const res = await fetch(`${baseUrl}/api/assets/${id}`, {
        headers: {
            cookie: sessionCookie ? `connect.sid=${sessionCookie}` : "",
        },
        cache: "no-store",
    });

    if (!res.ok) {
        throw new Error("Failed to fetch asset");
    }

    const data = await res.json();
    const asset: Asset = data.asset;

    return mobileCheck ? <MobUpdateAssetPage asset={asset} /> : <UpdateAssetPage asset={asset} />;
}
