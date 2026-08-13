"use client";

import { useEffect, useState } from "react";
import { FiArrowUp } from "react-icons/fi";

export default function BackToTop() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShow(window.scrollY > 300);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  if (!show) return null;

  return (
    <button
      onClick={scrollToTop}
      className="
        fixed
        bottom-6
        left-6
        w-14
        h-14
        rounded-full
        bg-cyan-500
        hover:bg-cyan-600
        text-white
        shadow-xl
        flex
        items-center
        justify-center
        z-50
        transition-all
      "
    >
      <FiArrowUp size={24} />
    </button>
  );
}