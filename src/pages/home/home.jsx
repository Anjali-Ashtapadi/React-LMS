import {Swiper, SwiperSlide} from "swiper/react";
import { Autoplay, EffectFade } from "swiper/modules";

import "swiper/css";
import "swiper/css/effect-fade";

import data from "../../data/data";


const Home = () => {
  return (
    <Swiper
      spaceBetween={30}
      speed={3000}
      autoplay={{ delay: 3000, disableOnInteraction: false }}
      effect="fade"
      fadeEffect={{ crossFade: true }}
      modules={[Autoplay, EffectFade]}
    >
      {data.map(({ id, colorLite, mainText, subText, img }) => (
        <SwiperSlide key={id}>
          <div
            style={{ backgroundColor: colorLite }}
            className="w-full h-screen grid grid-cols-1 md:grid-cols-2 items-center px-10"
          >
            {/* Left Text */}
            <div className="text-white space-y-6">
              <h1 className="text-5xl font-bold leading-tight">
                {mainText}
              </h1>
              <p className="text-xl opacity-90">
                {subText}
              </p>
              <button className="bg-yellow-400 text-black px-6 py-3 rounded-lg font-semibold hover:scale-105 transition">
                Explore Course
              </button>
            </div>

            {/* Right Image */}
            <div className="flex justify-center">
              <img
                src={img}
                alt={mainText}
                className="w-full max-w-lg drop-shadow-2xl"
              />
            </div>
          </div>
        </SwiperSlide>
      ))}
    </Swiper>
  );
};

export default Home;