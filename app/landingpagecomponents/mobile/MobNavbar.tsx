import React from "react";
import Link from 'next/link';
import MobileDropdownMenu from "./MobNavDropdown";

const MobileNavbar = () => {
    return (
        <nav className="fixed top-0 left-0 right-0 flex justify-between items-center bg-base-100 px-5 py-4 shadow-md z-50">
            {/* Left: Logo */}
            <div className="flex items-center gap-2 text-2xl font-extrabold text-primary">
                <span role="img" aria-label="FixMate logo">
                    🛠️
                </span>
                <span>FixMate</span>
            </div>

            {/* DaisyUI dropdown (no JS needed) */}
            <MobileDropdownMenu />
        </nav>
    );
};

export default MobileNavbar;
