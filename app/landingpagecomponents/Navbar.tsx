import Link from 'next/link';

export default function Navbar() {
    return (
        <nav className="navbar fixed top-0 left-0 bg-base-100 shadow-md px-10 py-4 flex justify-between items-center">
            <div className="flex items-center gap-3 text-3xl font-extrabold text-primary">
                <span className="text-4xl">🛠️</span> FixMate
            </div>
            <div className="hidden md:flex flex-1 justify-center space-x-8 text-lg">
                <a href="#features" className="hover:text-primary font-medium">Features</a>
                <a href="#how-it-works" className="hover:text-primary font-medium">How It Works</a>
                <a href="#pricing" className="hover:text-primary font-medium">Pricing</a>
                <a href="#contact" className="hover:text-primary font-medium">Contact</a>
            </div>
            <div className="flex items-center gap-3">
                <Link href="/login">
                    <button className="btn btn-ghost text-lg">Login</button>
                </Link>
                <Link href="/register">
                    <button className="btn btn-primary btn-lg">Register</button>
                </Link>
            </div>
        </nav>
    );
}
