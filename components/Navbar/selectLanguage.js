"use client"

import { useLanguageStore } from "@/store/changeLanguage"
import Image from "next/image"
import langIcon from '@/public/assets/landing/Navbar/langIcon.png'
import { useState } from 'react'

export default function LanguageSwitcher({ div }) {
    const { language, setLanguage } = useLanguageStore()
    const [active, setActive] = useState(false)

    const languages = ['en', 'ru', 'am']
    const langOption = {
        en: "Eng",
        ru: "Рус",
        am: "Հայ"
    }

    const handleSelect = (lang) => {
        setLanguage(lang)
        setActive(false)
    }

    return (
        <div className={div}>
                <button
                    onClick={() => setActive(!active)}
                    className={`${active ? "bg-[#B4C800]/40 rounded-tl rounded-tr" : " rounded"} flex cursor-pointer hover:bg-[#000000]/40 justify-center items-center gap-2 text-white px-3 py-2 w-full`}
                >
                    <span>{langOption[language]}</span>
                    <Image src={langIcon} width={25} height={25} alt="Language icon" />
                </button>

                {active && (
                    <div className="absolute top-[36px] mt-1 right-0 w-24 bg-[#B4C800]/40 text-white rounded-bl rounded-br shadow-lg z-10 w-full">
                        {languages.filter((l) => l !== language).map((lang) => (
                            <button
                                key={lang}
                                onClick={() => handleSelect(lang)}
                                className="w-full text-left px-3 py-2 hover:bg-gray-700"
                            >
                                {langOption[lang]}
                            </button>
                        ))}
                    </div>
                )}

        </div>
    )
}
