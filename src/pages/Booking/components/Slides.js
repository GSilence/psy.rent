/* eslint-disable react/style-prop-object */
/* eslint-disable jsx-a11y/label-has-associated-control */
import React from 'react';
import PropTypes from 'prop-types';
import './Slides.css';


function Slides({
  photos,
}) {
  return (
    <div className="container slider-container">

      <div data-am-fadeshow="next-prev-navigation">

        {photos.map((p, index) => <input type="radio" name="css-fadeshow" id={`slide-${index + 1}`} key={p.id} />)}

        <div className="fs-slides">
          {photos.map((p) => <div className="fs-slide" style={{ backgroundImage: `url(${p.urlLink})` }} key={p.id} />)}
        </div>

        <div className="fs-quick-nav">
          {photos.map((p, index) => <label className="fs-quick-btn" htmlFor={`slide-${index + 1}`} key={p.id} />)}
        </div>

        <div className="fs-prev-nav">
          {photos.map((p, index) => <label className="fs-prev-btn" htmlFor={`slide-${index + 1}`} key={p.id} />)}
        </div>

        <div className="fs-next-nav">
          {photos.map((p, index) => <label className="fs-next-btn" htmlFor={`slide-${index + 1}`} key={p.id} />)}
        </div>

      </div>

    </div>
  );
}

Slides.propTypes = {
  photos: PropTypes.arrayOf(PropTypes.shape()).isRequired,
};

export default Slides;
