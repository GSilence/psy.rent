import React from 'react';
import './Loader.css';


function Loader() {
  return (
    <>
      <div className="shadow active" />
      <span className="loader" style={{ zIndex: 101 }} />
    </>
  );
}

export default Loader;

