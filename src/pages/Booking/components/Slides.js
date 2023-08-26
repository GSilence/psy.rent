/* eslint-disable react/style-prop-object */
/* eslint-disable jsx-a11y/label-has-associated-control */
import React from 'react';
import PropTypes from 'prop-types';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/swiper-bundle.min.css';
import 'swiper/swiper.min.css';


function Slides({
  photos,
}) {
  return (
    <Swiper
      spaceBetween={1}
      slidesPerView={1}
    >
      {photos.map((p) => <SwiperSlide key={p.id}><img style={{ height: '150px' }} src={p.urlLink} alt="img" /></SwiperSlide>)}
    </Swiper>
  );
}

Slides.propTypes = {
  photos: PropTypes.arrayOf(PropTypes.shape()).isRequired,
};

export default Slides;
