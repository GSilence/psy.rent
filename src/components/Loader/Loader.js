import React from 'react';
import './Loader.css';


function Sidebar() {
  return (
    <>
      <div className="shadow active" />
      <span className="loader" style={{ zIndex: 101 }} />
    </>
  );
}

export default Sidebar;

