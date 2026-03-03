import { ChevronLeft, ChevronRight } from "lucide-react";
import React from "react";
import { FaAngleLeft, FaAngleRight } from "react-icons/fa";

import { useSwiper } from "swiper/react";

export const SwiperNavigation = () => {
  const swiper = useSwiper();

  return (
    <>
      <button
        className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 border border-white/30 hover:bg-primary hover:border-primary flex items-center justify-center text-white hover:text-[#112D4E] transition-all opacity-0 group-hover:opacity-100"
        onClick={() => swiper.slidePrev()}
      >
        <ChevronLeft size={20} />
      </button>
      <button
        className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 border border-white/30 hover:bg-primary hover:border-primary flex items-center justify-center text-white hover:text-[#112D4E] transition-all opacity-0 group-hover:opacity-100"
        onClick={() => swiper.slideNext()}
      >
        <ChevronRight size={20} />
      </button>
    </>
  );
};
