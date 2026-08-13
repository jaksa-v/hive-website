import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import ProgramCard from "./ProgramCard";
import ActivityCard from "./ActivityCard";

interface Slide {
  type: "program" | "activity";
  data: any;
}

interface CarouselProps {
  slides: Slide[];
  type?: "activities" | "categories" | "default";
}

export default function Carousel({ slides, type = "default" }: CarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0);
  const [isMobile, setIsMobile] = useState(false);
  const itemCount = slides.length;
  const itemsPerSlide = isMobile ? 1 : 3;
  const totalGroups = Math.ceil(itemCount / itemsPerSlide);

  useEffect(() => {
    const query = window.matchMedia("(max-width: 767px)");
    const sync = () => setIsMobile(query.matches);
    sync();
    query.addEventListener("change", sync);
    return () => query.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    if (currentIndex >= itemCount) setCurrentIndex(0);
  }, [itemCount, currentIndex]);

  const goToPrevious = () => {
    setDirection(-1);
    setCurrentIndex((prev) => {
      const next = prev - itemsPerSlide;
      return next < 0
        ? Math.floor((itemCount - 1) / itemsPerSlide) * itemsPerSlide
        : next;
    });
  };

  const goToNext = () => {
    setDirection(1);
    setCurrentIndex((prev) => {
      const next = prev + itemsPerSlide;
      return next >= itemCount ? 0 : next;
    });
  };

  const goToSlide = (groupIndex: number) => {
    const targetIndex = groupIndex * itemsPerSlide;
    setDirection(targetIndex > currentIndex ? 1 : -1);
    setCurrentIndex(targetIndex);
  };

  const renderCard = (slide: Slide) =>
    slide.type === "program" ? (
      <ProgramCard item={slide.data} />
    ) : (
      <ActivityCard item={slide.data} />
    );

  if (!itemCount) return null;

  return (
    <div className="relative w-full mx-auto">
      <div
        className={`overflow-hidden relative px-1 py-3 ${
          type === "activities" ? "min-h-[355px]" : "min-h-[445px]"
        }`}
      >
        <AnimatePresence initial={false} mode="popLayout" custom={direction}>
          <motion.div
            key={`${currentIndex}-${itemsPerSlide}`}
            initial={{ opacity: 0, x: direction * 64 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: direction * -64 }}
            transition={{ duration: 0.32, ease: [0.2, 0.75, 0.2, 1] }}
            drag={isMobile ? "x" : false}
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.16}
            onDragEnd={(_, info) => {
              if (!isMobile) return;
              if (info.offset.x < -55 || info.velocity.x < -500) goToNext();
              if (info.offset.x > 55 || info.velocity.x > 500) goToPrevious();
            }}
            className="w-full absolute inset-x-0 top-3"
          >
            <div className="hidden md:grid grid-cols-3 gap-4 lg:gap-5 w-full px-1">
              {[0, 1, 2].map((offset) => {
                const index = currentIndex + offset;
                return index < itemCount ? (
                  <div key={index} className="min-w-0">
                    {renderCard(slides[index])}
                  </div>
                ) : (
                  <div key={`empty-${offset}`} />
                );
              })}
            </div>

            <div className="md:hidden w-full pr-[9%] pl-1">
              {currentIndex < itemCount && renderCard(slides[currentIndex])}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="flex items-center justify-between gap-4 mt-4 px-1">
        <div className="flex items-center gap-3 min-w-0 flex-1">
          <span className="font-mono text-[11px] text-white/45 whitespace-nowrap">
            {String(Math.floor(currentIndex / itemsPerSlide) + 1).padStart(2, "0")} / {String(totalGroups).padStart(2, "0")}
          </span>
          <div className="h-px bg-white/10 flex-1 max-w-[170px] overflow-hidden rounded-full">
            <div
              className="h-full bg-gradient-to-r from-[#02C9BF] to-[#BF02C9] transition-[width] duration-300"
              style={{ width: `${((Math.floor(currentIndex / itemsPerSlide) + 1) / totalGroups) * 100}%` }}
            />
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={goToPrevious}
            className="h-11 w-11 rounded-full border border-white/10 bg-white/[0.045] hover:bg-white/[0.09] hover:border-white/20 text-white flex items-center justify-center transition-all duration-200"
            aria-label="Prethodni slajd"
          >
            <span aria-hidden="true">←</span>
          </button>
          <button
            onClick={goToNext}
            className="h-11 w-11 rounded-full border border-white/10 bg-white/[0.045] hover:bg-white/[0.09] hover:border-[#02C9BF]/40 text-white flex items-center justify-center transition-all duration-200"
            aria-label="Sljedeći slajd"
          >
            <span aria-hidden="true">→</span>
          </button>
        </div>
      </div>
    </div>
  );
}
