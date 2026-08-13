"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";
import ThemeToggle from "./ThemeToggle";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const links = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Skills", href: "#skills" },
    { name: "Projects", href: "#projects" },
    { name: "Process", href: "#process" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <nav
      className="
      fixed
      top-4
      left-1/2
      -translate-x-1/2
      z-50
      w-[90%]
      max-w-6xl
      bg-white/80
      dark:bg-gray-900/80
      backdrop-blur-xl
      border
      border-gray-200
      dark:border-cyan-500/20
      rounded-2xl
      shadow-xl
      dark:shadow-[0_10px_40px_rgba(6,182,212,0.30)]
      px-6
      py-4
      transition-all
      "
    >

      <div className="flex items-center justify-between">

        {/* Logo */}
        <a
          href="#home"
          className="text-2xl font-bold text-cyan-500"
        >
          Victor
        </a>


        {/* Desktop Links */}
        <ul
          className="
          hidden
          md:flex
          items-center
          gap-8
          text-gray-700
          dark:text-gray-300
          "
        >

          {links.map((link) => (
            <li key={link.name}>
              <a
                href={link.href}
                className="
                hover:text-cyan-500
                transition
                "
              >
                {link.name}
              </a>
            </li>
          ))}

        </ul>



        {/* Right Side */}
        <div className="flex items-center gap-4">


          {/* Theme Button */}
          <ThemeToggle />


          {/* Hire Button */}
          <a
            href="#hire"
            className="
            hidden
            md:flex
            bg-cyan-500
            hover:bg-cyan-600
            text-white
            px-6
            py-2
            rounded-xl
            font-semibold
            transition
            "
          >
            Hire Me
          </a>



          {/* Mobile Button */}
          <button
            onClick={() => setOpen(!open)}
            className="
            md:hidden
            text-cyan-500
            "
          >

            {
              open
              ?
              <X size={28}/>
              :
              <Menu size={28}/>
            }

          </button>


        </div>


      </div>




      {/* Mobile Menu */}

      {
        open && (

          <div
          className="
          md:hidden
          mt-6
          border-t
          border-gray-200
          dark:border-gray-700
          pt-5
          "
          >

            <ul
            className="
            flex
            flex-col
            gap-5
            text-center
            text-gray-700
            dark:text-gray-300
            "
            >

              {
                links.map((link)=>(
                  <li key={link.name}>

                    <a
                    href={link.href}
                    onClick={()=>setOpen(false)}
                    className="
                    hover:text-cyan-500
                    transition
                    "
                    >
                      {link.name}
                    </a>

                  </li>
                ))
              }


              <div className="flex justify-center pt-3">

                <a
                href="#hire"
                onClick={()=>setOpen(false)}
                className="
                bg-cyan-500
                text-white
                py-3
                px-8
                rounded-xl
                font-semibold
                "
                >
                  Hire Me
                </a>

              </div>


            </ul>


          </div>

        )
      }


    </nav>
  );
}
