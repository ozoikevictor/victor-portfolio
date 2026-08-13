"use client";

import { TypeAnimation } from "react-type-animation";
import ParticlesBackground from "@/components/ParticlesBackground";
import AnimatedBackground from "@/components/AnimatedBackground";
import { HiOutlineDownload } from "react-icons/hi";

export default function Hero() {

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth",
    });
  };


  return (
    <section
      id="home"
      className="
      relative
      min-h-screen
      overflow-hidden
      bg-slate-50
      dark:bg-gray-950
      flex
      items-center
      justify-center
      px-6
      py-24
      scroll-mt-24
      "
    >

      {/* Animated Gradient */}
      <AnimatedBackground />


      {/* Particles */}
      <ParticlesBackground />



      {/* Hero Content */}
      <div
        className="
        relative
        z-10
        w-full
        max-w-6xl
        grid
        md:grid-cols-2
        gap-16
        items-center
        "
      >



        {/* Left Side */}

        <div className="text-center md:text-left order-2 md:order-1">


          <h1
            className="
            animate-fade-up
            text-4xl
            sm:text-5xl
            md:text-6xl
            font-bold
            text-slate-950
            dark:text-white
            tracking-tight
            leading-tight
            "
          >

            Hi, I'm{" "}

            <span
              className="
              bg-gradient-to-r
              from-cyan-400
              to-blue-400
              bg-clip-text
              text-transparent
              "
            >
              Ozoike Victor
            </span>

          </h1>



          <div
            className="
            animate-fade-up
            mt-5
            h-10
            text-xl
            md:text-3xl
            font-semibold
            "
          >

            <TypeAnimation
              sequence={[
                "Software Developer",
                2000,
                "Full Stack Developer",
                2000,
                "Software Tester",
                2000,
                "React Developer",
                2000,
                "AI Developer",
                2000,
              ]}
              speed={50}
              repeat={Infinity}
              wrapper="span"
              className="text-cyan-400"
            />

          </div>




          <p
            className="
            animate-fade-up
            mt-8
            max-w-xl
            mx-auto
            md:mx-0
            text-slate-600
            dark:text-gray-400
            text-lg
            leading-8
            "
          >

            Welcome to my portfolio website! I'm a passionate Full Stack
            Developer who enjoys building modern, responsive and AI-powered
            web applications using React, Next.js, TypeScript and Node.js.

          </p>




          <div
            className="
            animate-fade-up
            mt-10
            flex
            flex-col
            sm:flex-row
            justify-center
            md:justify-start
            gap-5
            "
          >



            <button
              onClick={() => scrollTo("projects")}
              className="
              rounded-xl
              bg-cyan-500
              px-8
              py-4
              font-semibold
              text-black
              hover:bg-cyan-400
              hover:scale-105
              transition-all
              duration-300
              shadow-[0_0_25px_rgba(6,182,212,0.4)]
              "
            >
              View Projects
            </button>





            <a
              href="/Assets/cv/Victorcv.pdf"
              download
              className="
              inline-flex
              items-center
              justify-center
              gap-2
              rounded-xl
              border
              border-cyan-500
              px-8
              py-4
              font-semibold
              text-slate-900
              dark:text-white
              hover:bg-cyan-500
              hover:text-black
              hover:scale-105
              transition-all
              duration-300
              "
            >

              <HiOutlineDownload className="text-xl" />

              Download CV

            </a>


          </div>


        </div>





        {/* Right Side Image */}

        <div
          className="
          animate-fade-scale
          order-1
          md:order-2
          flex
          justify-center
          md:justify-end
          "
        >

          <div className="relative">


            {/* Glow */}

            <div
              className="
              absolute
              inset-0
              rounded-full
              bg-cyan-500/30
              blur-3xl
              animate-pulse
              "
            />



            {/* Image */}

            <div
              className="
              relative
              w-72
              h-72
              md:w-96
              md:h-96
              rounded-full
              overflow-hidden
              border-4
              border-cyan-400
              shadow-[0_0_60px_rgba(6,182,212,0.5)]
              animate-floating
              "
            >

              <img
                src="/images/profile.jpg"
                alt="Ozoike Victor"
                className="
                w-full
                h-full
                object-cover
                "
              />

            </div>


          </div>


        </div>



      </div>


    </section>
  );
}
