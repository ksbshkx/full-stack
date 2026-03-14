import React from 'react';
import './PixelTitle.css';

function PixelTitle({ children, size = 'large' }) {
  return (
    <h1 className={`pixel-title pixel-title--${size}`}>
      {children}
    </h1>
  );
}

export default PixelTitle;
