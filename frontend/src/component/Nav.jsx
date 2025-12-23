import bgimg from '../assets/bannerbg.jpg'

const Nav = () => {
    return (
        <>
            <div className="relative px-5 md:px-20 py-5 bg-black text-white">
                
                {/* Bg Image */}
                <div
                    className="absolute inset-0 bg-cover bg-center opacity-30"
                    style={{ backgroundImage: `url(${bgimg})` }}
                ></div>

                <div className="relative z-10">
                    
                    {/* NAVBAR */}
                    <div className="flex justify-between items-center">

                        {/* Logo */}
                        <div className="text-3xl md:text-4xl font-bold text-red-600 cursor-pointer transition duration-300 hover:scale-105">
                            NETFLIX
                        </div>

                        <div className="flex items-center gap-3">
                            
                            {/* Language Dropdown */}
                            <select
                                className="border p-1 md:p-2 pr-10 border-gray-500 bg-black bg-opacity-50 rounded hover:border-white transition text-sm md:text-base"
                            >
                                <option className="text-white">English</option>
                                <option className="text-white">हिन्दी</option>
                                <option className="text-white">عربي</option>
                            </select>

                            {/* Sigin Button */}
                            <button
                                onClick={() => window.location.href = "/signin.html"}
                                className="bg-red-600 px-4 py-1 md:px-5 md:py-2 rounded font-semibold transition hover:bg-red-700 hover:scale-105 active:scale-95"
                            >
                                Sign In
                            </button>
                        </div>
                    </div>

                    {/* HERO TEXT */}
                    <div className="py-16 md:py-28 flex flex-col items-center text-center">

                        <div className="text-4xl md:text-6xl font-bold max-w-3xl leading-tight">
                            Unlimited movies, shows, and more
                        </div>

                        <div className="py-5 font-semibold text-lg md:text-xl">
                            Starts at ₹149. Cancel at any time.
                        </div>

                        <p className="text-sm md:text-base">
                            Ready to watch? Enter your email to create or restart your membership.
                        </p>

                        <div className="py-5 flex flex-col md:flex-row gap-4 md:gap-5 items-center">
                            <input
                                className="border border-gray-500 p-2 md:p-3 bg-black bg-opacity-60 rounded w-64 md:w-80 text-sm md:text-base focus:border-white transition"
                                type="text"
                                placeholder="Email Address"
                            />

                            <button
                                onClick={() => window.location.href = "/signin.html"}
                                className="bg-red-600 py-2 px-6 md:px-8 rounded font-semibold text-sm md:text-base transition hover:bg-red-700 hover:scale-105 active:scale-95"
                            >
                                Get Started
                            </button>
                        </div>
                    </div>

                </div>
            </div>
        </>
    )
}

export default Nav
