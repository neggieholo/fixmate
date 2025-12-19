import React from 'react'
import Image from "next/image";
import Link from 'next/link'; 

const LandingPage = () => {
  return (
    <div>
                {/* Hero / Advert */}
                <section className="min-h-[95vh] flex flex-col-reverse md:flex-row items-center justify-between px-10 py-16 gap-10 bg-linear-to-r from-primary/40 to-secondary/20">
                    {/* Text content */}
                    <div className="flex-1 text-start">
                        <h1 className="text-4xl md:text-5xl font-extrabold mb-4 border-primary leading-tight">
                            Simplify Your Maintenance Management
                        </h1>
                        <p className="text-base md:text-lg mb-8 max-w-lg text-base-content/80">
                            Track schedules, organize assets, and automate tasks effortlessly — all in one place.
                        </p>
                        <div className="space-x-3">
                            <Link href='/register' className="btn btn-primary btn-lg">Get Started</Link>
                            <button className="btn btn-ghost btn-lg">Learn More</button>
                        </div>
                    </div>
    
                    {/* Image content */}
                    <div className="flex-1 flex justify-center">
                        <Image
                            src="/dashboard_2.jpg"
                            alt="App dashboard"
                            width={800}
                            height={600}
                            className="rounded-2xl shadow-xl transition-transform duration-500 hover:scale-150"
                        />
                    </div>
                </section>
    
                {/* All-in-One Platform Section */}
                <section className="min-h-[95vh] flex flex-col-reverse md:flex-row items-center justify-between px-10 py-16 gap-10 bg-linear-to-r from-secondary/40 to-tertiary/20">
                    {/* Left: Placeholder Image */}
                    <div className="flex-1 flex justify-center">
                        <Image
                            src="/tasks_2.jpg"
                            alt="App dashboard"
                            width={800}
                            height={600}
                            className="rounded-2xl shadow-xl transition-transform duration-500 hover:scale-150"
                        />
                    </div>
    
                    {/* Right: Text Content */}
                    <div className="flex-1 text-center md:text-left">
                        <h2 className="text-3xl md:text-4xl font-extrabold text-primary mb-4">
                            Everything Maintenance, All in One Place
                        </h2>
                        <p className="text-base md:text-lg text-base-content/80 mb-4">
                            From scheduling to reporting, FixMate handles it all.
                            <br />
                            No juggling multiple tools—just simple, effective maintenance management.
                            <br />
                            Easy setup and minimal training required.
                        </p>
                    </div>
                </section>
    
                {/* Footer */}
                <footer className="bg-gray-600 text-white py-10 px-6">
                    <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between gap-8">
                        {/* Contact */}
                        <div className="flex-1 text-center md:text-left">
                            <p className="font-semibold text-lg mb-2">Contact</p>
                            <p>
                                <a href="mailto:contact@fixmate.com" className="text-blue-400 hover:underline">
                                    contact@fixmate.com
                                </a>
                            </p>
    
                            {/* Social Media */}
                            <div className="mt-4 flex justify-center md:justify-start gap-4">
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
                        <div className="flex-1 grid grid-cols-2 md:grid-cols-5 gap-6 text-center md:text-left">
                            <div>
                                <p className="font-semibold text-lg mb-3 border-b border-gray-700 pb-1">Company</p>
                                <ul className="space-y-2">
                                    <li><a href="#" className="hover:text-blue-400 transition">About</a></li>
                                    <li><a href="#" className="hover:text-blue-400 transition">Leadership</a></li>
                                    <li><a href="#" className="hover:text-blue-400 transition">Investors</a></li>
                                    <li><a href="#" className="hover:text-blue-400 transition">Careers</a></li>
                                    <li><a href="#" className="hover:text-blue-400 transition">Customers</a></li>
                                </ul>
                            </div>
                            <div>
                                <p className="font-semibold text-lg mb-3 border-b border-gray-700 pb-1 invisible md:visible">More</p>
                                <ul className="space-y-2">
                                    <li><a href="#" className="hover:text-blue-400 transition">Partners</a></li>
                                    <li><a href="#" className="hover:text-blue-400 transition">Events</a></li>
                                    <li><a href="#" className="hover:text-blue-400 transition">Insights & Trends</a></li>
                                    <li><a href="#" className="hover:text-blue-400 transition">Newsroom</a></li>
                                    <li><a href="#" className="hover:text-blue-400 transition">Contact</a></li>
                                </ul>
                            </div>
                        </div>
                    </div>
    
                    {/* Footer bottom */}
                    <div className="mt-10 text-center text-sm text-gray-400">
                        © 2025 FixMate. All Rights Reserved.
                    </div>
                </footer>
            </div>
  )
}

export default LandingPage