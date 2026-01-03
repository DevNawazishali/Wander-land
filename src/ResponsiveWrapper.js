import React, { useEffect, useState } from 'react';

function ResponsiveWrapper({ children }) {
  const [scale, setScale] = useState(1);

  const updateScale = () => {
    const screenWidth = window.screen.width;
    const scaleFactor = screenWidth / 1920; // The original design width is 1920px
    setScale(scaleFactor);
  };

  useEffect(() => {
    updateScale();
    window.addEventListener('resize', updateScale);
    return () => window.removeEventListener('resize', updateScale);
  }, []);

  return (
    <div style={{ transform: `scale(${scale})`, transformOrigin: '0 0' }}>
      {children}
    </div>
  );
}

export default ResponsiveWrapper;
