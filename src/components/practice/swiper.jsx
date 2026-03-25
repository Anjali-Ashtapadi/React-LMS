import React from 'react';
import {Swiper,SwiperSlide} from 'swiper/react';
import 'swiper/css';
import 'swiper/css/effect-fade'
import {Autoplay,EffectFade} from 'swiper/modules'
import data from '../../data/data';

const PracticeComponent = () => {
  return (
    <Swiper 
    spaceBetween={30}
    speed = {3000}
    autoplay = {{delay:3000, disableOnInteraction:false}}
    modules = {[Autoplay,EffectFade]}
    effect='fade'
    fadeEffect={{crossFade:true}}
    >
      {data.map(({id,mainText,subText,img})=>(
        <SwiperSlide key={id}>
          <div>
            {/* left section */}
            <div>

            </div>
            {/* right section */}
            <div className='flex justify-center'>
              <img src={im} alt={mainText} className='w-full max-w-lg' />
            </div>
          </div>

        </SwiperSlide>
      ))}


    </Swiper>

  )
}

export default PracticeComponent
