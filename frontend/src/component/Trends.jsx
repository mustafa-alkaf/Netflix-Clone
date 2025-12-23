import { useRef } from "react";
import trend1 from "../assets/1.webp";
import trend2 from "../assets/2.webp";
import trend3 from "../assets/3.webp";
import trend4 from "../assets/4.webp";
import trend5 from "../assets/5.webp";
import trend6 from "../assets/6.webp";
import trend7 from "../assets/7.webp";
import trend8 from "../assets/8.webp";
import trend9 from "../assets/9.webp";
import trend10 from "../assets/10.webp";

function Trends() {
    const scrollRef = useRef(null);

    const movies = [
        { id: 1, url: trend1 },
        { id: 2, url: trend2 },
        { id: 3, url: trend3 },
        { id: 4, url: trend4 },
        { id: 5, url: trend5 },
        { id: 6, url: trend6 },
        { id: 7, url: trend7 },
        { id: 8, url: trend8 },
        { id: 9, url: trend9 },
        { id: 10, url: trend10 },
    ];

    const scrollByAmount = (dir = "right") => {
        const el = scrollRef.current;
        if (!el) return;
        const amount = el.clientWidth * 0.8 * (dir === "right" ? 1 : -1);
        el.scrollBy({ left: amount, behavior: "smooth" });
    };

    return (
        <section className="relative bg-black pt-10 pb-10">
            <div className="px-8 md:px-20">
                <h2 className="text-white font-bold text-2xl mb-4">Trending Now</h2>

                <div className="relative">
                    {/* Left arrow */}
                    <button
                        onClick={() => scrollByAmount("left")}
                        aria-label="Scroll left"
                        className="trend-arrow left-2 md:left-0"
                        type="button"
                    >
                        ◀
                    </button>

                    {/* Scroll row */}
                    <div
                        ref={scrollRef}
                        className="flex gap-8 overflow-x-auto hide-scrollbar py-4 px-6"
                    >
                        {movies.map((movie) => (
                            <div
                                key={movie.id}
                                className="relative flex-shrink-0 group transition-transform duration-300 hover:scale-110"
                            >
                                <img
                                    src={movie.url}
                                    alt={`#${movie.id}`}
                                    className="rounded-2xl min-w-[140px] md:min-w-[170px] lg:min-w-[200px] object-cover z-10 relative block"
                                />

                                <div className="absolute -left-6 md:-left-8 bottom-3 md:bottom-4 pointer-events-none z-30 transition-transform duration-300 group-hover:scale-110 stroke-text">
                                    <span className="text-[48px] md:text-[80px] lg:text-[120px] font-extrabold drop-shadow-lg">
                                        {movie.id}
                                    </span>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Right arrow */}
                    <button
                        onClick={() => scrollByAmount("right")}
                        aria-label="Scroll right"
                        className="trend-arrow right-2 md:right-0"
                        type="button"
                    >
                        ▶
                    </button>
                </div>
            </div>
        </section>
    );
}

export default Trends;
