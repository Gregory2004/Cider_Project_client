"use client"

import { useEffect, useState } from "react"
import Image from "next/image"
import TerevLogo from "@/public/assets/landing/Navbar/TerevLogo.webp"
import LanguageSwitcher from "./selectLanguage"
import NavCarousel from "@/components/Navbar/NavItemsCarousel"
import { useLanguageStore } from "@/store/changeLanguage"

export function NavElem({ targetId, children, offset = 0 }) {
  const handleClick = (e) => {
    e.preventDefault();
    const target = document.getElementById(targetId);
    if (!target) return;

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
    <button onClick={handleClick} className="cursor-pointer">
      {children}
    </button>
  );
}



export default function Navbar() {
    const { t } = useLanguageStore()
    const menuItems = [
        { id: "section1", key: "section1" },
        { id: "section2", key: "section2" },
        { id: "section3", key: "section3" },
        { id: "section4", key: "section4" },
        { id: "section5", key: "section5" },
    ]

    const [showTopBar, setShowTopBar] = useState(true)
    const [lastScrollY, setLastScrollY] = useState(0)

    useEffect(() => {
        const handleScroll = () => {
            const currentScroll = -window.scrollY
            if (currentScroll > lastScrollY) {
                setShowTopBar(true)
            } else {
                setShowTopBar(false)
            }
            setLastScrollY(currentScroll)
        }

        window.addEventListener("scroll", handleScroll)
        return () => window.removeEventListener("scroll", handleScroll)
    }, [lastScrollY])

    return (
        <nav className="fixed w-full z-10 max-xl:backdrop-blur-[3px]">
            <div
                className={` bg-[#000000]/30 max-lg:bg-[#000000]/50 text-white xl:hidden flex justify-center items-center font-medium overflow-hidden transition-all duration-300 ${showTopBar ? "h-[60px]" : "h-0"
                    }`}
            ></div>

            <div className="h-[25px] bg-[#000000]/30 max-xl:hidden"></div>


            <div className="relative flex justify-start items-center max-xl:justify-center bg-[#000000]/30 h-[50px] max-xl:h-[65px] max-lg:h-[95px] max-lg:bg-[#000000]/50  xl:border-t border-b border-white">
                <ul className="flex text-white w-[468px] justify-around items-center xl:ml-10 max-lg:hidden">
                    {menuItems.map((item) => (
                        <li key={item.id}>
                            <NavElem targetId={item.id}>{t(item.key)}</NavElem>
                        </li>
                    ))}
                </ul>

                <NavCarousel items={menuItems} />
                <Image
                    className="absolute left-1/2 -translate-x-1/2 top-1/2 -translate-y-1/2 max-xl:-top-[22px]"
                    src={TerevLogo}
                    quality={100}
                    height={67}
                    width={67}
                    alt="Terev Logo"
                />

                <LanguageSwitcher div={"absolute right-[20px] flex items-center w-20 max-xl:top-[-40px]"} />
            </div>

            <div className="h-[5px] bg-[#000000]/30 border-b border-white"></div>
        </nav>
    )
}
