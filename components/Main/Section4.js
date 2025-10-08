import Emotions, { Emotion } from "../Other/Emotions"
import check from "@/public/assets/landing/Section4/check.png"
import freedom from "@/public/assets/landing/Section4/freedom.png"
import inspiration from "@/public/assets/landing/Section4/inspiration.png"
import leaves from "@/public/assets/landing/Section4/leaves.png"

import { useLanguageStore } from "@/store/changeLanguage"

export default function Section4(){
    const {t} = useLanguageStore()
    
    const items = [
        {
            img:check,
            title:t('nb_ntrcns_title'),
            name:t('nb_ntrcns_text')
        },
        {
            img:inspiration,
            title:t('nb_emotions_title'),
            name:t('nb_emotions_text')
        },
        {
            img:freedom,
            title:t('nb_freedom_title'),
            name:t('nb_freedom_text')
        },
         {
            img:leaves,
            title:t('nb_natural_title'),
            name:t('nb_natural_text')
        },
        
    ]
    return (<><section className="h-[235px] w-full bg-[#B9CB4F] flex items-center justify-center">
            <Emotions items={items}/>
            
        </section>
    </>
        
    )
}

