"use client"
import Image from "next/image"
import About1 from "@/public/assets/landing/Section3/About1.webp"
import About2 from "@/public/assets/landing/Section3/About2.webp"

import { useLanguageStore } from "@/store/changeLanguage"

export default function Section3() {
    const { t } = useLanguageStore()
    return (
        <section id="section4" className="relative mt-[120px] mb-[120px] w-full flex justify-between" aria-label="About Section">
            <div className="rounded-xl overflow-hidden w-[45%] h-[455px] bg-center  max-lg:hidden" style={{ backgroundImage: `url(${About1.src})` }}></div>
            <div
  className="rounded-xl overflow-hidden w-[45%] h-[455px] max-md:h-[337px]  bg-no-repeat bg-cover bg-center lg:hidden"
  style={{ backgroundImage: `url(${About2.src})` }}
></div>

            <div className=" w-[47%] relative">
                <h2 className="font-bold text-[#B9CB4F] whitespace-nowrap text-[36px] absolute top-0 left-0 max-sm:hidden">{t('aboutUs')}</h2>
                
                <div className="mt-[60px] max-sm:mt-0 w-[90%] max-h-[455px]">
                    {t('aboutUsText').split("\n").map((line, idx) => (
                        <p className="text-[clamp(12px,1.8vw,20px)]" key={idx}>
                            {line}
                            <br />
                            <br />
                        </p>
                    ))}
                </div>

            </div>
            <h2 className="font-bold text-[#B9CB4F] whitespace-nowrap text-[36px] absolute -top-[70px] right-1/2 translate-x-1/2 sm:hidden">{t('aboutUs')}</h2>
        </section>

    )
}