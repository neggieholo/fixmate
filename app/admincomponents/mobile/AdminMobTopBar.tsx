"use client";

import { Power, Settings } from 'lucide-react';
import { useRouter } from 'next/navigation';

const AdminMobTopBar = () => {
    const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL;
    const router = useRouter();

    
    const handleLogout = async () => {
        await fetch(`${BASE_URL}/api/logout`, {
        method: "POST",
        credentials: "include",
        });
        // await localforage.removeItem("user");
        window.location.href = "/admin";
    };

    
    return (
        <nav className="fixed top-0 left-0 right-0 h-16 bg-base-100 shadow flex items-center justify-between px-4 z-40">
            <h1 className="text-xl font-bold text-primary flex items-center gap-2">
                🛠️ <span>FixMate Admin</span>
            </h1>

            
      {/* Settings & Logout separate row */}
      <div className="flex justify-evenly gap-3 px-2 py-1 mt-1">
        {/* <button
          onClick={() => router.push("/home/settings")}
        >
          <Settings size={20} />
        </button> */}

        <button
          onClick={handleLogout}
          className="flex flex-col items-center px-2 py-1"
        >
          <Power size={20} strokeWidth={2.5} />
        </button>
      </div>
        </nav>
    );
};

export default AdminMobTopBar;
