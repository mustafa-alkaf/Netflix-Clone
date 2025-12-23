import { LuMonitorPlay } from "react-icons/lu";

const Reasons = () => {
  const reasons = [
    {
      title: "Enjoy on your TV",
      para: "Watch on smart TVs, PlayStation, Xbox, Chromecast, Apple TV, Blu-ray players and more.",
      icons: <LuMonitorPlay />,
    },
    {
      title: "Download your shows to watch offline",
      para: "Save your favourites easily and always have something to watch.",
      icons: <LuMonitorPlay />,
    },
    {
      title: "Watch everywhere",
      para: "Stream unlimited movies and TV shows on your phone, tablet, laptop, and TV.",
      icons: <LuMonitorPlay />,
    },
    {
      title: "Create profiles for kids",
      para: "Send kids on adventures with their favourite characters in a space made just for them — free with your membership",
      icons: <LuMonitorPlay />,
    },
  ];

  return (
    <div className="px-6 md:px-20 py-10">
      {/* Title */}
      <div className="font-bold text-2xl md:text-3xl mb-5">
        More Reasons to join
      </div>

      {/* Card */}
      <div className="flex flex-col md:flex-row md:flex-wrap gap-8 md:gap-10 justify-center">
        {reasons.map((reason, index) => {
          return (
            <div
              key={index}
              className="relative w-full sm:w-[320px] md:w-[360px] h-[280px] md:h-[320px] rounded-2xl p-6 md:p-10 bg-gradient-to-b from-blue-950 via-indigo-900 to-gray-900"
            >
              <div className="font-bold text-xl md:text-2xl">
                {reason.title}
              </div>

              <div className="py-3 md:py-5 text-gray-400 text-sm md:text-base">
                {reason.para}
              </div>

              <div className="text-6xl md:text-7xl right-6 bottom-6 md:right-10 md:bottom-10 absolute opacity-50">
                {reason.icons}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Reasons;