import Image from "next/image";
import Link from "next/link";

export default function MobileLandingPage() {
    return (
        <div className="bg-base-200 flex flex-col">
            {/* 🌟 Hero Section */}
            <section className="flex-col items-center text-center px-5 pt-24 pb-20 gap-8 bg-linear-to-r from-primary/40 to-secondary/30">
                <div>
                    <h1 className="text-2xl font-extrabold mb-3 leading-snug text-primary">
                        Simplify Your Maintenance Management
                    </h1>
                    <p className="text-sm mb-6 text-base-content/80">
                        Track schedules, organize assets, and automate tasks — all from your phone.
                    </p>
                    <div className="flex flex-col gap-3 w-full">
                        <Link href='/register' className="btn btn-primary btn-md w-full">Get Started</Link>
                        <button className="btn btn-ghost btn-md w-full">Learn More</button>
                    </div>
                </div>

                <div className="w-full flex justify-center">
                    <Image
                        src="/dashboard_2.jpg"
                        alt="App dashboard preview"
                        width={360}
                        height={260}
                        className="rounded-2xl shadow-xl w-[90%] transition-transform duration-500"
                    />
                </div>
            </section>

            {/* ⚙️ All-in-One Platform Section */}
            <section className="flex-col items-center text-center px-5 pt-20 pb-20 gap-8 bg-linear-to-r from-secondary/40 to-tertiary/20">
                <div>
                    <h2 className="text-2xl font-extrabold mb-3 leading-snug text-primary">
                        Everything Maintenance, All in One Place
                    </h2>
                    <p className="text-sm mb-6 text-base-content/80">
                        From scheduling to reporting, FixMate handles it all.
                        <br />
                        No juggling multiple tools—just simple, effective maintenance management.
                        <br />
                        Easy setup and minimal training required.
                    </p>
                </div>

                <div className="w-full flex justify-center">
                    <Image
                        src="/tasks_2.jpg"
                        alt="App tasks preview"
                        width={360}
                        height={260}
                        className="rounded-2xl shadow-xl w-[85%] transition-transform duration-500"
                    />
                </div>
            </section>

            {/* 📞 Footer */}
            <footer className="bg-gray-800 text-white py-10 px-5 rounded-t-2xl">
                <div className="flex flex-col items-center gap-8 max-w-md mx-auto">
                    {/* Contact */}
                    <div className="text-center">
                        <p className="font-semibold text-lg mb-2">Contact</p>
                        <a
                            href="mailto:contact@fixmate.com"
                            className="text-blue-400 hover:underline"
                        >
                            contact@fixmate.com
                        </a>

                        {/* Socials */}
                        <div className="mt-4 flex justify-center gap-5">
                            <a href="#" className="hover:text-blue-500" aria-label="Facebook">
                                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M22,12A10,10,0,1,0,10,22V14H7v-3h3V8.5a4,4,0,0,1,4-4h3v3H14a1,1,0,0,0-1,1V11h4l-1,3H13v8A10,10,0,0,0,22,12Z" />
                                </svg>
                            </a>
                            <a href="#" className="hover:text-blue-400" aria-label="Twitter">
                                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M22,5.9a8.1,8.1,0,0,1-2.4.7,4.2,4.2,0,0,0,1.8-2.3,8.2,8.2,0,0,1-2.6,1,4.1,4.1,0,0,0-7,3.7A11.7,11.7,0,0,1,3,4.9a4.1,4.1,0,0,0,1.3,5.5,4,4,0,0,1-1.8-.5v.1a4.1,4.1,0,0,0,3.3,4,4,4,0,0,1-1.8.1,4.1,4.1,0,0,0,3.8,2.8A8.3,8.3,0,0,1,2,19.6,11.7,11.7,0,0,0,8.3,21c7.9,0,12.2-6.5,12.2-12.1v-.5A8.7,8.7,0,0,0,22,5.9Z" />
                                </svg>
                            </a>
                            <a href="#" className="hover:text-pink-500" aria-label="Instagram">
                                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M7 2C4.2 2 2 4.2 2 7v10c0 2.8 2.2 5 5 5h10c2.8 0 5-2.2 5-5V7c0-2.8-2.2-5-5-5H7zm10 1.5c.8 0 1.5.7 1.5 1.5S17.8 6.5 17 6.5 15.5 5.8 15.5 5 16.2 3.5 17 3.5zM12 7a5 5 0 1 1-5 5 5 5 0 0 1 5-5zm0 2a3 3 0 1 0 3 3 3 3 0 0 0-3-3z" />
                                </svg>
                            </a>
                        </div>
                    </div>

                    {/* Company Links */}
                    <div className="grid grid-cols-2 gap-6 text-center">
                        <div>
                            <p className="font-semibold text-lg mb-2 border-b border-gray-700 pb-1">
                                Company
                            </p>
                            <ul className="space-y-2">
                                <li><a href="#" className="hover:text-blue-400">About</a></li>
                                <li><a href="#" className="hover:text-blue-400">Leadership</a></li>
                                <li><a href="#" className="hover:text-blue-400">Investors</a></li>
                                <li><a href="#" className="hover:text-blue-400">Careers</a></li>
                                <li><a href="#" className="hover:text-blue-400">Customers</a></li>
                            </ul>
                        </div>
                        <div>
                            <p className="font-semibold text-lg mb-2 border-b border-gray-700 pb-1">
                                More
                            </p>
                            <ul className="space-y-2">
                                <li><a href="#" className="hover:text-blue-400">Partners</a></li>
                                <li><a href="#" className="hover:text-blue-400">Events</a></li>
                                <li><a href="#" className="hover:text-blue-400">Insights</a></li>
                                <li><a href="#" className="hover:text-blue-400">Newsroom</a></li>
                                <li><a href="#" className="hover:text-blue-400">Contact</a></li>
                            </ul>
                        </div>
                    </div>

                    {/* Footer Bottom */}
                    <div className="text-center text-xs text-gray-400">
                        © 2025 FixMate. All Rights Reserved.
                    </div>
                </div>
            </footer>
        </div>
    );
}
