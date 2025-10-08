import useEmblaCarousel from "embla-carousel-react";
import { useLanguageStore } from "@/store/changeLanguage";
import { useState, useEffect, useCallback } from "react";

export default function NavCarousel({ items }) {
  const [emblaRef, embla] = useEmblaCarousel({ loop: true });
  const { t } = useLanguageStore();
  const [active, setActive] = useState(0);
  useEffect(() => {
  if (active === null || active === undefined) return; // проверяем на null/undefined, а не на 0

  const targetId = items[active]?.id;
  if (!targetId) return;

  const target = document.getElementById(targetId);
  if (!target) return;

  const navbar = document.querySelector("nav");
  const offset = navbar ? navbar.offsetHeight : 0;

  const targetY = target.getBoundingClientRect().top + window.scrollY - offset;
  const startY = window.scrollY;
  const distance = targetY - startY;
  const duration = 800;
  let startTime = null;

  const animateScroll = (currentTime) => {
    if (!startTime) startTime = currentTime;
    const timeElapsed = currentTime - startTime;
    const progress = Math.min(timeElapsed / duration, 1);
    const ease = 1 - Math.pow(1 - progress, 3);

    window.scrollTo(0, startY + distance * ease);

    if (timeElapsed < duration) requestAnimationFrame(animateScroll);
  };

  requestAnimationFrame(animateScroll);
}, [active]);


  useEffect(() => {
    if (embla) embla.scrollTo(active, true);
  }, [embla]);

  const onSelect = useCallback(() => {
    if (!embla) return;
    setActive(embla.selectedScrollSnap());
  }, [embla]);

  useEffect(() => {
    if (!embla) return;
    onSelect();
    embla.on("select", onSelect);
    return () => embla.off("select", onSelect);
  }, [embla, onSelect]);

  
  

  const scrollToSection = (targetId) => {
    const target = document.getElementById(targetId);
    if (!target) return;

    const navbar = document.querySelector("nav"); 
    const offset = navbar ? navbar.offsetHeight : 0;

    const targetY = target.getBoundingClientRect().top + window.scrollY - offset;
    const startY = window.scrollY;
    const distance = targetY - startY;
    const duration = 800;
    let startTime = null;

    const animateScroll = (currentTime) => {
      if (!startTime) startTime = currentTime;
      const timeElapsed = currentTime - startTime;
      const progress = Math.min(timeElapsed / duration, 1);
      const ease = 1 - Math.pow(1 - progress, 3); 

      window.scrollTo(0, startY + distance * ease);

      if (timeElapsed < duration) requestAnimationFrame(animateScroll);
    };

    requestAnimationFrame(animateScroll);
  };

  return (
    <div className="w-[70%] lg:hidden relative overflow-hidden">
      <div ref={emblaRef}>
        <ul className="flex whitespace-nowrap">
          {items.map((item, idx) => (
            <li
              key={idx}
              className="flex-[0_0_33%] flex flex-col items-center justify-center"
            >
              <button
                onClick={() => {
                  embla.scrollTo(idx);
                  setActive(idx);
                  scrollToSection(item.id); 
                }}
                className={`
                  cursor-pointer text-center px-[30px] py-[10px] rounded-2xl
                  transition-colors duration-500 ease-in-out
                  ${active === idx ? "text-white" : "text-white/75"}
                `}
                style={{
                  backgroundColor: active === idx ? item.color : "transparent",
                }}
              >
                {t(item.id)}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
