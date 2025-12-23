import bgimg from '../assets/bannerbg.jpg';

export default function Signin() {
  return (
    <div className="min-h-screen w-full relative bg-black text-white">

      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center opacity-40"
        style={{ backgroundImage: `url(${bgimg})` }}
      ></div>

      
      <div className="relative z-10">

        {/* TOP  */}
        <div className="
          flex justify-between items-center 
          px-6 md:px-20 py-5
        ">
          {/* Logo */}
          <h1 className="
            text-3xl md:text-4xl font-bold text-red-600 
            cursor-pointer hover:scale-105 transition
          "
            onClick={() => window.location.href = "/"}
          >
            NETFLIX
          </h1>

          {/* Buttons Right Side */}
          <div className="flex gap-3">

            {/* Home Button */}
            <button
              onClick={() => window.location.href = "/home.html"}
              className="
                bg-red-600 px-4 py-2 rounded font-semibold 
                hover:bg-red-700 transition hover:scale-105
                text-sm md:text-base
              "
            >
              Home
            </button>

            {/* Back Button */}
            <button
              onClick={() => window.location.href = "/"}
              className="
                bg-red-600 px-4 py-2 rounded font-semibold 
                hover:bg-red-700 transition hover:scale-105
                text-sm md:text-base
              "
            >
              Back
            </button>

          </div>
        </div>

        {/* FORM */}
        <div className="
          flex items-start justify-center 
          pt-32 md:pt-48 pb-20
        ">
          <div className="
            bg-black bg-opacity-80 
            p-8 md:p-10 rounded-lg 
            w-[90%] max-w-sm
            shadow-xl
            hover:bg-opacity-90 transition
          ">
            <h1 className="text-3xl font-bold mb-6">Sign In</h1>

            <input
              type="email"
              placeholder="Email"
              className="
                w-full mb-4 p-3 bg-gray-700 rounded outline-none
                focus:ring-2 focus:ring-red-500 transition
              "
            />

            <input
              type="password"
              placeholder="Password"
              className="
                w-full mb-6 p-3 bg-gray-700 rounded outline-none
                focus:ring-2 focus:ring-red-500 transition
              "
            />

            <button
              onClick={() => window.location.href = "/home.html"}
              className="
                w-full bg-red-600 p-3 rounded font-bold
                hover:bg-red-700 hover:scale-[1.03] transition
              "
            >
              Sign In
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
