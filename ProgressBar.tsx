import React, { useEffect, useState } from 'react';
export function ProgressBar() {
  const [width, setWidth] = useState(0);
  useEffect(() => {
    const handleScroll = () => {
      const scrolled =
      document.documentElement.scrollTop || document.body.scrollTop;
      const total =
      (document.documentElement.scrollHeight || document.body.scrollHeight) -
      document.documentElement.clientHeight;
      setWidth(scrolled / total * 100);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  return (
    <div className="progress-container">
      <div
        className="progress-bar"
        style={{
          width: `${width}%`
        }}>
      </div>
    </div>);

}