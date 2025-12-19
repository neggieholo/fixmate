import React from 'react'
import { headers } from "next/headers";
import DashboardPage from '@/app/dashboardcomponents/Dashboard'
import MobileDashboard from '@/app/dashboardcomponents/mobile/MobDashboard';
import { isMobile } from '@/app/landingpagecomponents/mobile/ismobile';
import { cookies } from "next/headers";
import { Asset, Schedule, Task, User } from '@/app/utlis/interfaces';

const dashboard = async () => {
  const headersList = await headers();
  const userAgent = headersList.get("user-agent") || "";
  const mobileCheck = isMobile(userAgent);
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL;

  const cookieStore = await cookies();
  const sessionCookie = cookieStore.get("connect.sid")?.value;
  console.log("Session Cookie:", sessionCookie);
  const res = await fetch(`${baseUrl}/api/auth/user`, {
    headers: {
      cookie: sessionCookie ? `connect.sid=${sessionCookie}` : "",
    },
    cache: "no-store",
  });

  const data = await res.json();
  const user: User = data || null;
  
  const tasksRes = await fetch(`${baseUrl}/api/tasks`, {
    headers: { 
      cookie: sessionCookie ? `connect.sid=${sessionCookie}` : "",
    },
    cache: "no-store",
  });
  const tasksData = await tasksRes.json();
  const tasks: Task[] = tasksData.tasks || [];


  const schedulesRes = await fetch(`${baseUrl}/api/schedules`, {
    headers: { 
      cookie: sessionCookie ? `connect.sid=${sessionCookie}` : "",
    },
    cache: "no-store",
  });
  const schedulesData = await schedulesRes.json();
  const schedules: Schedule[] = schedulesData.schedules || [];


  const assetsRes = await fetch(`${baseUrl}/api/assets`, {
    headers: { 
      cookie: sessionCookie ? `connect.sid=${sessionCookie}` : "",
    },
    cache: "no-store",
  });
  const assetsData = await assetsRes.json();
  const assets: Asset[] = assetsData.assets || [];
  return (
    <>
      {mobileCheck ? <MobileDashboard user={user} assets={assets} tasks={tasks} schedules={schedules} /> :
        <DashboardPage user={user} assets={assets} tasks={tasks} schedules={schedules} />}
    </>
  )
}

export default dashboard