import { FaArrowRight } from "react-icons/fa";
import Abhinay from "../assets/Abhinay.png";

const Hero = () => {
  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center pt-16 bg-[#05051f] text-white"
    >
      <div className="max-w-7xl mx-auto px-6 py-20 w-full Home">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">

          {/* Left Content */}
          <div className="text-center md:text-left">
            <h1 className=" md:text-6xl lg:text-7xl font-bold text-zinc-800 dark:text-white mb-6 via-purple-500 to-pink-500 bg-gradient-to-r text-transparent bg-clip-text text-transparent animate-pulse">
              <span className="font">
                MERN stack
              </span>
              <br />
              <span className="text-cyan-500">
                Developer
              </span>
            </h1>

            <p className="text-lg md:text-xl leading-relaxed text-white mb-8 max-w-2xl">
              I am a MERN Full Stack Developer with a passion for
              building scalable and efficient web applications. I have
              experience in developing RESTful APIs, working with databases,
              and implementing authentication and authorization mechanisms.
              I am always eager to learn new technologies and improve my
              skills.
            </p>

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row justify-center md:justify-start gap-4">

              <a
                href="#projects"
                className="flex items-center justify-center gap-2 bg-cyan-500 hover:bg-cyan-600 text-white font-bold py-3 px-6 rounded-lg shadow-lg transition duration-300"
              >
                Check My Work
                <FaArrowRight />
              </a>

              <a
                href="#contact"
                className="flex items-center justify-center gap-2 bg-zinc-800 hover:bg-zinc-900 text-white font-bold py-3 px-6 rounded-lg shadow-lg transition duration-300"
              >
                Contact Me
                <FaArrowRight />
              </a>

            </div>
          </div>

          {/* Right Image */}
          <div className="flex justify-center md:justify-center w-full min-w-0 electric-ring md:translate-x-40 animate-pulse">
            <div className="relative w-64 h-64 sm:w-80 sm:h-80 lg:w-80 lg:h-96 rounded-full overflow-hidden img-shadow electric-border">

              {/* Profile Image */}
              <div className="electric-photo ">
              <img
                src={Abhinay}
                alt="Abhinay"
                className="w-full h-full object-cover"
              />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;