// src/components/Footer.jsx
import React from "react";

export default function Footer() {
    return (
        <footer className="bg-black text-gray-300">
            <div className="max-w-7xl mx-auto px-6 md:px-20 py-10">

                {/* top line */}
                <div className="mb-6 text-sm">
                    <span>Questions? Call </span>
                    <a href="tel:0008009191743" className="underline">000-800-919-1743</a>
                </div>

                {/* 4-column grid on md+, 2 on sm, 1 on xs */}
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 text-sm">

                    <div className="flex flex-col gap-3">
                        <button className="text-left underline text-gray-300 hover:text-white transition">FAQ</button>
                        <button className="text-left underline text-gray-300 hover:text-white transition">Investor Relations</button>
                        <button className="text-left underline text-gray-300 hover:text-white transition">Privacy</button>
                        <button className="text-left underline text-gray-300 hover:text-white transition">Speed Test</button>
                    </div>

                    <div className="flex flex-col gap-3">
                        <button className="text-left underline text-gray-300 hover:text-white transition">Help Centre</button>
                        <button className="text-left underline text-gray-300 hover:text-white transition">Jobs</button>
                        <button className="text-left underline text-gray-300 hover:text-white transition">Cookie Preferences</button>
                        <button className="text-left underline text-gray-300 hover:text-white transition">Legal Notices</button>
                    </div>

                    <div className="flex flex-col gap-3">
                        <button className="text-left underline text-gray-300 hover:text-white transition">Account</button>
                        <button className="text-left underline text-gray-300 hover:text-white transition">Ways to Watch</button>
                        <button className="text-left underline text-gray-300 hover:text-white transition">Corporate Information</button>
                        <button className="text-left underline text-gray-300 hover:text-white transition">Only on Netflix</button>
                    </div>

                    <div className="flex flex-col gap-3">
                        <button className="text-left underline text-gray-300 hover:text-white transition">Media Centre</button>
                        <button className="text-left underline text-gray-300 hover:text-white transition">Terms of Use</button>
                        <button className="text-left underline text-gray-300 hover:text-white transition">Contact Us</button>
                    </div>
                </div>


                <div className="mt-6 w-full flex justify-start">
                    <label htmlFor="lang" className="sr-only">Language</label>

                    <div className="inline-block relative">
                        <select
                            id="lang"
                            className="appearance-none bg-transparent border border-gray-700 rounded px-3 py-2 text-sm w-44 pr-8 text-left focus:outline-none focus:ring-1 focus:ring-gray-600"
                            defaultValue="en"
                            aria-label="Select language"
                        >
                            <option value="en">English</option>
                            <option value="hi">हिन्दी</option>
                            <option value="ar">عربي</option>
                        </select>

                        <svg
                            className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-300"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                            xmlns="http://www.w3.org/2000/svg"
                        >
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path>
                        </svg>
                    </div>
                </div>

                {/* bottom small text */}
                <div className="mt-6 text-xs text-gray-500">
                    <div className="mb-2">Netflix India</div>
                    <div>
                        This page is protected by Google reCAPTCHA to ensure you&apos;re not a bot.{" "}
                        <a className="underline" href="#">Learn more</a>.
                    </div>
                </div>
            </div>
        </footer>
    );
}
