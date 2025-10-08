"use client"
import bgParallax from "@/public/assets/landing/Section2/bgParallax.webp"
import { useRef, useState, useLayoutEffect } from "react"
import { useLanguageStore } from "@/store/changeLanguage"
import Image from "next/image"

export default function Section2() {
    const { t } = useLanguageStore()

    return (
        <section >
            <div id="section3" className="w-[100vw]  max-h-[450px] h-[25vw] min-h-[200px] bg-cover bg-center bg-fixed relative"
                style={{
                    backgroundImage: `url(${bgParallax.src})`,
                }}>
                <h1
                
                 className="absolute right-1/2 translate-x-1/2 top-1/2 text-white z-5">
                    {t("readBlog")}
                </h1>
                <div className="backdrop-blur-[7px] w-full h-full bg-[#094A00]/20 bg-blur-sd"></div>
            </div>
            <div className="w-full h-[34px] bg-[#B9CB4F]"></div>

        </section>
    )
}