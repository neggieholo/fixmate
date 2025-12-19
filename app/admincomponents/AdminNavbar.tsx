import Link from 'next/link';

export default function AdminNavbar() {
    return (
        <nav className="navbar fixed top-0 left-0 bg-base-100 shadow-md px-10 py-4 flex justify-start items-center">
            <div className="flex items-center gap-3 text-3xl font-extrabold text-primary">
                <span className="text-4xl">🛠️</span> FixMate Admin
            </div>
        </nav>
    );
}
