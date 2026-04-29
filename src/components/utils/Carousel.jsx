import { useEffect, useState } from "react";
import slides from '../data/carousel-img.json'

export default function Carousel({ className = "" }) {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const nextSlide = () => {
    setCurrent((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrent((prev) =>
      prev === 0 ? slides.length - 1 : prev - 1
    );
  };

  return (
    <section className={`h-full ${className}`}>
      <div className="h-full w-full relative overflow-hidden rounded-xl">
        
        {slides.length > 0 && (
          <>
            <img
              src={slides[current].image}
              alt={slides[current].title}
              className="w-full h-full object-cover"
            />

            <div className="absolute bottom-0 left-0 p-4 bg-black/40 text-white w-full">
              <h2 className="text-lg font-bold">
                {slides[current].title}
              </h2>
              <p className="text-sm">
                {slides[current].description}
              </p>
            </div>
          </>
        )}

        <div className="absolute inset-0 flex justify-between items-center px-2">
          <button
            onClick={prevSlide}
            className="bg-black/50 text-white px-2 py-1 rounded"
          >
            Prev
          </button>
          <button
            onClick={nextSlide}
            className="bg-black/50 text-white px-2 py-1 rounded"
          >
            Next
          </button>
        </div>

      </div>
    </section>
  );
}