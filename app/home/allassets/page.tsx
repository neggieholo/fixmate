import React from 'react'
import { headers } from "next/headers";
import { isMobile } from "@/app/landingpagecomponents/mobile/ismobile";
import AllAssetsClient from '@/app/dashboardcomponents/AllAssets';
import MobAllAssetsClient from '@/app/dashboardcomponents/mobile/MobAllAssets';
import { cookies } from "next/headers";
import { Asset } from '@/app/utlis/interfaces';


const AllAssets = async () => {
  const headersList = await headers();
  const userAgent = headersList.get("user-agent") || "";
  const mobileCheck = isMobile(userAgent);
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL;
  
      // Fetch all assets (SSR)
      const cookieStore = await cookies();
      const sessionCookie = cookieStore.get("connect.sid")?.value;
      const res = await fetch(`${baseUrl}/api/assets`, {
          headers: {
              cookie: sessionCookie ? `connect.sid=${sessionCookie}` : "",
          },
          cache: "no-store",
      });
  
      const data = await res.json();
      const assets: Asset[] = data.assets || [];

  return mobileCheck ? <MobAllAssetsClient assets={assets} /> : <AllAssetsClient assets={assets} />;
}

export default AllAssets;
