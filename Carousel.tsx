import React, { useEffect, useState, Children } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
interface CarouselProps {
  children: React.ReactNode[];
  autoScroll?: boolean;
  interval?: number;
}
export function Carousel({
  children,
  autoScroll = false,
  interval = 4000
}: CarouselProps) {
  const [index, setIndex] = useState(0);
  const count = Children.count(children);
  const next = () => setIndex((i) => (i + 1) % count);
  const prev = () => setIndex((i) => (i - 1 + count) % count);
  useEffect(() => {
    if (!autoScroll) return;
    const timer = setInterval(next, interval);
    return () => clearInterval(timer);
  }, [autoScroll, interval, count]);
  return (
    <div className="carousel-container">
      <div
        className="carousel-slides"
        style={{
          transform: `translateX(-${index * 100}%)`
        }}>
        
        {Children.map(children, (child) =>
        <div className="carousel-slide">{child}</div>
        )}
      </div>
      <button className="carousel-btn prev" onClick={prev}>
        <ChevronLeft size={16} />
      </button>
      <button className="carousel-btn next" onClick={next}>
        <ChevronRight size={16} />
      </button>
      <div className="carousel-dots">
        {Array.from({
          length: count
        }).map((_, i) =>
        <span
          key={i}
          className={`dot ${i === index ? 'active' : ''}`}
          onClick={() => setIndex(i)} />

        )}
      </div>
    </div>);

}