import { redirect } from "next/navigation";

export default function HomePage() {
    // This will immediately redirect to /home/dashboard
    redirect("/home/dashboard");
}
