"use client"
import { useLanguageStore } from '@/store/changeLanguage'
import styles from './Header.module.css'

export default function Header({ children }) {
    const { t } = useLanguageStore()
    return (
        <header id="section1" className={`${styles.header} h-[584px] w-full relative bg-no-repeat`}>
            {children}
            <div className='absolute w-full h-full bg-[#094A00]/30'></div>
            <div className='flex w-full h-full flex-col justify-center items-center text-white'>
                <h1 style={{
                    fontSize: `calc(25px + (56 - 25) * ((100vw - 500px) / (1900 - 500)))`,
                    
                }} className='z-2 font-bold tracking-[7px] max-md:mt-[-150px]'>{t('freedom')}</h1>
                <p
                    style={{
                        fontSize: `calc(20px + (35 - 20) * ((100vw - 500px) / (1900 - 500)))`,
                    }}
                    className='z-2 tracking-[-2px] max-lg:tracking-[1px]'>{t('inspired')}</p>
            </div>
        </header>
    )
}