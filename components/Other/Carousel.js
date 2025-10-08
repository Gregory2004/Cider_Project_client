import React from "react";
import useEmblaCarousel from "embla-carousel-react";
import Image from "next/image";
import { useLanguageStore } from "@/store/changeLanguage";
import Arrow from "@/public/assets/landing/Section1/Arrow.png"
import { useState, useEffect, useCallback } from "react";

const CarouselWithNavigation = ({ items }) => {
    const [emblaRef, embla] = useEmblaCarousel({ loop: true });
    const { t } = useLanguageStore()
    const [active, setActive] = useState(2);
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
    const scrollPrev = () => embla?.scrollPrev();
    const scrollNext = () => { embla?.scrollNext(); };



    return (
        <div className="w-full overflow-hidden mt-[70px] relative">
            <div ref={emblaRef}>
                <div style={{ display: "flex" }}>
                    {items.map((item, idx) => (
                        <div
                            key={idx}
                            className="flex-[0_0_27%] px-9 flex flex-col items-center"
                        >
                            <div className="relative  h-[457px] w-[457px] bg-center bg-cover max-sm:h-[300px] max-sm:w-[300px] flex" style={{ backgroundImage: `url(${item.bg})` }}>
                                <Image src={item.img} className="z-3" width={457} height={457} priority />
                                <div
                                    className={`
                                                    absolute right-1/2 translate-x-1/2 top-[30%] 
                                                    h-[266px] w-[208px] max-sm:hidden rounded-full z-2
                                                    transition-all duration-500 ease-in-out
                                                    ${active === idx ? "opacity-100 scale-100" : "opacity-0 scale-75"}
                                                `}
                                    style={{
                                        backgroundColor: item.color,
                                        filter: "blur(40px)"
                                    }}
                                ></div>

                            </div>
                            <p
                                className={`
    mt-[20px] text-center px-[30px] py-[10px] rounded-2xl 
    transition-all duration-500 ease-in-out
    ${active === idx ? "text-white" : "text-gray-800"}
  `}
                                style={{
                                    backgroundColor: active === idx ? item.color : "transparent"
                                }}
                            >
                                {t(item.name)}
                            </p>
                        </div>
                    ))
                    }
                </div>

            </div>
            <button className="p-[10px] absolute top-[210px] z-3 left-[30px] max-sm:top-[115px]" onClick={scrollPrev}><Image className="rotate-[180deg] max-sm:h-[26] max-sm:w-[30px]" src={Arrow.src} width={40} height={74} /></button>
            <button className="p-[10px] absolute top-[210px] z-3 right-[30px] max-sm:top-[115px]" onClick={scrollNext}><Image className="max-sm:h-[26] max-sm:w-[30px]" src={Arrow.src} width={40} height={74} /></button>
            <div style={{ background: "linear-gradient(to right, #FFFFFF03 0%, #ffffff4d 25%, #ffffffdf 50%, #FFFFFF 100%)"}} className="absolute h-full w-[120px] right-0 top-0 bg-white z-1"></div>
            <div style={{ background: "linear-gradient(to left, #FFFFFF03 0%, #ffffff4d 25%, #ffffffdf 50%, #FFFFFF 100%)"}} className="absolute h-full w-[120px] left-0 top-0 bg-white z-1"></div>
        </div>
    );
};

export default CarouselWithNavigation;