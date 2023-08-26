/* eslint-disable react/style-prop-object */
/* eslint-disable jsx-a11y/label-has-associated-control */
import React from 'react';
import PropTypes from 'prop-types';
import SwiperCore, { Navigation, Pagination } from 'swiper';
import { Swiper, SwiperSlide } from 'swiper/react';
import '../../../assets/sccs/swiper.css';
import '../../../assets/sccs/navigation.css';
import '../../../assets/sccs/pagination.css';


SwiperCore.use([Navigation, Pagination]);
function Slides({
  photos,
}) {
  return (
    <Swiper
      spaceBetween={24}
      slidesPerView="auto"
      navigation
      pagination={{
        clickable: true,
      }}
    >
      {photos.map((p) => <SwiperSlide key={p.id}><img src={p.urlLink} alt="Фотография кабинета" /></SwiperSlide>)}
    </Swiper>
  );
}

Slides.propTypes = {
  photos: PropTypes.arrayOf(PropTypes.shape()).isRequired,
};

export default Slides;
