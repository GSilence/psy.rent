import React from 'react';
import PropTypes from 'prop-types';


function CurrentTimeLine({ time, width }) {
  return (
    <div style={{
      display: 'flex',
      flexDirection: 'row',
      alignItems: 'center',
      position: 'absolute',
      width: `${width}px`,
      padding: '0px 24px',
      top: `${((Math.floor(time) - 10) * 80 + 54) + (Number(time.toFixed(2).split('.')[1]) / 60) * 80}px`,
      zIndex: 10,
    }}
    >
      <div style={{
        padding: '5px 10px', backgroundColor: 'red', borderRadius: '15px', color: '#fff', fontSize: '10px',
      }}
      >
        {`${Math.trunc(time)}:${time.toFixed(2).split('.')[1]}`}
      </div>
      <div style={{ borderBottom: '1px solid red', width: '100%' }} />
    </div>
  );
}

CurrentTimeLine.propTypes = {
  time: PropTypes.number.isRequired,
  width: PropTypes.number.isRequired,
};

export default CurrentTimeLine;
