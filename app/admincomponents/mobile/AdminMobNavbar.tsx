import React from "react";

const AdminMobileNavbar = () => {
    return (
        <nav className="fixed top-0 left-0 right-0 flex justify-between items-center bg-base-100 px-5 py-4 shadow-md z-50">
            {/* Left: Logo */}
            <div className="flex items-center gap-2 text-2xl font-extrabold text-primary">
                <span role="img" aria-label="FixMate logo">
                    🛠️
                </span>
                <span>FixMate Admin</span>
            </div>
        </nav>
    );
};

export default AdminMobileNavbar;
