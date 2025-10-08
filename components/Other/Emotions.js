import useEmblaCarousel from "embla-carousel-react";
import Image from "next/image";
import { useLanguageStore } from "@/store/changeLanguage";
import { useState, useEffect, useCallback } from "react";

export default function Emotions({ items }) {
    const [emblaRef, embla] = useEmblaCarousel({ loop: true });
    const { t } = useLanguageStore()
    const [active, setActive] = useState(0);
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

    return (
        <div className="overflow-hidden w-[90%] relative text-white">
            <div ref={emblaRef}>
                <div className=" flex w-full justify-around">
                    {items.map((item, idx) => (
                        <div
                            key={idx}
                            className="flex-[0_0_20%] max-xl:flex-[0_0_40%] max-lg:flex-[0_0_100%] flex flex-col items-center justify-around"
                        >
                            <div className="w-[300px] text-center flex flex-col items-center">
                                <Image src={item.img} className="z-3" width={52} height={52} priority />
                                <div>
                                    <h1 className="text-[18px] font-bold mt-[5px]">{item.title}</h1>
                                    <p
                                        className='text-[12px] mt-[5px]'
                                    >
                                        {t(item.name)}
                                    </p>
                                </div>
                            </div>

                        </div>
                    ))
                    }
                </div>

            </div>
        </div>
    );
};
