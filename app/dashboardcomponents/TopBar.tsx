"use client";

import { useUser } from "../utlis/UserContext";
import UserProfileDropdown from "../utlis/Profile";

const TopBar = () => {
    const { user } = useUser();

    return (
        <nav className="h-16 bg-base-100 shadow flex items-center justify-between px-6 z-40">
            <div className="flex-1 max-w-md">
                <div className="w-full">
                    <h5 className="text-lg font-bold">Hi, {user?.name}</h5>
                </div>
            </div>

            <div className="flex items-center gap-4">
                {/* Notification button */}
                <button className="btn btn-ghost btn-circle">
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-6 w-6 text-gray-600"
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

export default TopBar;
