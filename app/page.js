"use client"
import dynamic from "next/dynamic";
import { useState, useEffect } from "react";

const Navbar = dynamic(() => import("@/components/Navbar/Navbar"), { ssr: false });
const Header = dynamic(() => import("@/components/Header/Svoboda"), { ssr: false });
const Section1 = dynamic(() => import("@/components/Main/Section1"), { ssr: false });
const Section2 = dynamic(() => import("@/components/Main/Section2"), { ssr: false });
const Section3 = dynamic(() => import("@/components/Main/Section3"), { ssr: false });
const Section4 = dynamic(() => import("@/components/Main/Section4"), { ssr: false });
const Contacts = dynamic(() => import("@/components/Footer/Contacts"), { ssr: false });

export default function Landing() {
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  if (!isClient) return null; // 🔒 ничего не показываем до загрузки клиента

  return (
    <>
      <Header>
        <Navbar />
      </Header>
      <main>
        <Section1 />
        <Section2 />
        <Section3 />
        <Section4 />
      </main>
      <Contacts />
    </>
  );
}
