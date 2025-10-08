"use client";
import { useLanguageStore } from "@/store/changeLanguage";
import { useState } from "react";

export default function Contacts({ children }) {
    const { t } = useLanguageStore();
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        surname: "",
        message: "",
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log("📩 Отправленные данные:", formData);
    };

    return (
        <footer className="pt-10" id="section5">
            <div className=" mx-auto flex flex-col-reverse md:flex-row justify-around gap-10 px-5">
                <div>
                    <h1 className="font-bold mb-10 max-md:text-[34px]">{t("contacts")}</h1>
                    <p className="text-[14px] py-[2px]">{t("addressLine1")}</p>
                    <p className="text-[14px] py-[2px]">{t("addressLine2")}</p>
                    <p className="text-[14px] py-[2px]">alcoterev@gmail.com</p>
                    <p className="text-[14px] py-[2px]">+374 (55) 880 228</p>
                </div>

                <div className="w-full max-w-[400px]">
                    <form
                        onSubmit={handleSubmit}
                        className="flex flex-col gap-3 w-full"
                    >
                        <div className="flex justify-between">
                            <input
                                type="text"
                                name="name"
                                placeholder={t('name')}
                                value={formData.name}
                                onChange={handleChange}
                                className="bg-transparent placeholder:text-[#000] placeholder:text-[12px] border border-white/30  pt-2 outline-none border-b-black  transition-all"
                            />
                            <input
                                type="text"
                                name="surname"
                                placeholder={t('surname')}
                                value={formData.surname}
                                onChange={handleChange}
                                className="bg-transparent placeholder:text-[#000] placeholder:text-[12px] border border-white/30  pt-2 outline-none border-b-black  transition-all"
                            />
                        </div>


                        <input
                            type="email"
                            name="email"
                            placeholder={t('email')}
                            value={formData.email}
                            onChange={handleChange}
                            required
                            className="bg-transparent placeholder:text-[#000] placeholder:text-[12px] border border-white/30  pt-2 outline-none border-b-black  transition-all"
                        />

                        <textarea
                            name="message"
                            placeholder={t('message')}
                            value={formData.message}
                            onChange={handleChange}
                            required
                            className="bg-transparent placeholder:text-[#000] placeholder:text-[12px] border border-white/30  py-2 outline-none border-b-black focus:border-b-black transition-all"
                        />

                        <button
                            type="submit"
                            className="bg-[#B9CB4F] text-white w-[105px] hover:bg-[#B9CB1f] transition-all py-2 mt-[20px] rounded-3xl font-semibold"
                        >
                            {t('send')}
                        </button>
                    </form>

                </div>

            </div>
            <div className="w-full h-[400px] mt-6 overflow-hidden">
                <iframe
                    src="https://www.google.com/maps?q=39.9215,44.6424&z=15&output=embed"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen=""
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                ></iframe>

            </div>
            <p className="py-[10px] text-center">(С) 2025 ООО «Terev Alco».</p>

        </footer>
    );
}

