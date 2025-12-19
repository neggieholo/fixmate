"use client";

import UserProfileDropdown from '@/app/utlis/Profile';
import { useUser } from '@/app/utlis/UserContext';

const MobTopBar = () => {
    const { user } = useUser();

    
    return (
        <nav className="fixed top-0 left-0 right-0 h-16 bg-base-100 shadow flex items-center justify-between px-4 z-40">
            <h1 className="text-xl font-bold text-primary flex items-center gap-2">
                🛠️ <span>FixMate</span>
            </h1>

            <div className="flex items-center gap-3">
                {/* Notification bell */}
                <button className="btn btn-ghost btn-circle">
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-6 w-6 text-gray-700"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="2"
                            d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6 6 0 10-12 0v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"
                        />
                    </svg>
                </button>

                {/* Avatar dropdown */}
                {user && <UserProfileDropdown user={user} />}
            </div>
        </nav>
    );
};

export default MobTopBar;
