import React from 'react'
import AddSchedulePage from '@/app/dashboardcomponents/AddSchedule'
import MobAddSchedulePage from '@/app/dashboardcomponents/mobile/MobAddSchedule';
import {  headers } from "next/headers";
import { isMobile } from "@/app/landingpagecomponents/mobile/ismobile";



const AddNewSchedulesPage = async () => {
  const headersList = await headers();
  const userAgent = headersList.get("user-agent") || "";
  const mobileCheck = isMobile(userAgent);
  return (
     mobileCheck ? <MobAddSchedulePage /> : <AddSchedulePage />
  )
}

export default AddNewSchedulesPage