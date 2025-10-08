"use client"
import { useLanguageStore } from "@/store/changeLanguage"
import styles from "./Main.module.css"
import BasicCarousel from "../Other/Carousel"
import Apricot from '@/public/assets/landing/Section1/Card2/Apricot.webp'
import ApricotBG from '@/public/assets/landing/Section1/Card2/ApricotBG.webp'
import Apple from '@/public/assets/landing/Section1/Card1/Apple.webp'
import AppleBG from '@/public/assets/landing/Section1/Card1/AppleBG.webp'
import Cherry from '@/public/assets/landing/Section1/Card3/Cherry.webp'
import CherryBG from '@/public/assets/landing/Section1/Card3/CherryBG.webp'
import Plum from '@/public/assets/landing/Section1/Card4/Plum.webp'
import PlumBG from '@/public/assets/landing/Section1/Card4/PlumBG.webp'
import Pomegranate from '@/public/assets/landing/Section1/Card5/Pomegranate.webp'
import PomegranateBG from '@/public/assets/landing/Section1/Card5/PomegranateBG.webp'


export default function Section1() {
    const { t } = useLanguageStore()

    const items = [
        {
            name: 'ciderPlum',
            bg: PlumBG.src,
            img: Plum.src,
            color:"#c59ac3"
        },
         {
            name: 'ciderPomegranate',
            bg: PomegranateBG.src,
            img: Pomegranate.src,
            color:"#d8e6b7"
        },
         {
            name: 'ciderApple',
            bg: AppleBG.src,
            img:Apple.src,
            color:"#b9ca50"
        },
         {
            name: 'ciderApricot',
            bg: ApricotBG.src,
            img:Apricot.src,
            color:"#fcc776"
        },
         {
            name: 'ciderCherry',
            bg: CherryBG.src,
            img: Cherry.src,
            color:"#f7b7b3"
        },
        
    ]
    return (
        <section aria-label="Карусель товаров" id="section2" className="mt-[60px] mb-[150px] w-full flex flex-col items-center">
            <div className="flex flex-col items-center w-[70%]">
                <h2 className={styles.assortment}>
                    {t("section2")}
                </h2>
                <p className="mt-5">{t("chooseFlavorOfMood")}</p>
            </div>
            <BasicCarousel items={items} />
        </section>
    )
}