"use client";
import { SlideProps } from "@assets/props/Props";
import Image from "next/image";

import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/effect-fade";
import { EffectFade, Autoplay } from "swiper/modules";
import { SwiperNavigation } from "@components/items/SwiperNavButtons";
interface HeroProps {
  Data: SlideProps[];
}

export default function Hero({ Data }: HeroProps) {
  return (
    <>
      <Swiper
        slidesPerView={1}
        autoplay={{
          delay: 10000,
          disableOnInteraction: false,
        }}
        loop={true}
        effect={"fade"}
        modules={[EffectFade, Autoplay]}
        className=""
      >
        {Data?.map((item, index) => (
          <SwiperSlide key={index}>
            <section className="relative h-screen w-full flex items-center justify-center">
              <div className="absolute inset-0">
                <Image
                  src={item.image}
                  alt="Hero Background"
                  fill
                  className="object-cover brightness-75"
                  priority
                />
              </div>

              <div
                className="relative z-10 text-center text-white px-4 ck-content"
                dangerouslySetInnerHTML={{
                  __html: item.describe ? item.describe : "",
                }}
              ></div>

              <SwiperNavigation />
            </section>
          </SwiperSlide>
        ))}
      </Swiper>
    </>
  );
}
