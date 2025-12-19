import { cookies, headers } from "next/headers";
import UpdateTaskPage from "@/app/dashboardcomponents/TaskUpdate";
import MobUpdateTask from "@/app/dashboardcomponents/mobile/MobUpdateTask";
import { Task } from "@/app/utlis/interfaces";
import { isMobile } from "@/app/landingpagecomponents/mobile/ismobile";

const baseUrl = process.env.NEXT_PUBLIC_BASE_URL;

export default async function UpdateTask({ params }: { params: { id: string } }) {
    const { id } = await params;
    const headersList = await headers();
    const userAgent = headersList.get("user-agent") || "";
    const mobileCheck = isMobile(userAgent);

    const cookieStore = await cookies();
    const sessionCookie = cookieStore.get("connect.sid")?.value;

    const res = await fetch(`${baseUrl}/api/tasks/${id}`, {
        headers: {
            cookie: sessionCookie ? `connect.sid=${sessionCookie}` : "",
        },
        cache: "no-store",
    });

    if (!res.ok) {
        throw new Error("Failed to fetch asset");
    }

    const data = await res.json();
    const task: Task = data.task;

    return mobileCheck ? <MobUpdateTask task={task} /> : <UpdateTaskPage task={task} />;
}
