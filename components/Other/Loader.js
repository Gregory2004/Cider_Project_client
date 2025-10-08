"use client";
import { useState, useEffect } from "react";

export default function ClientLoader({ children }) {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const MIN_TIME = 500; 
    const start = Date.now();

    const handleLoad = () => {
      const elapsed = Date.now() - start;
      const remaining = MIN_TIME - elapsed;
      if (remaining > 0) {
        setTimeout(() => setLoading(false), remaining);
      } else {
        setLoading(false);
      }
    };

    if (document.readyState === "complete") {
      handleLoad();
    } else {
      window.addEventListener("load", handleLoad);
      return () => window.removeEventListener("load", handleLoad);
    }
  }, []);

  if (loading) {
    return (
      <div className="fixed inset-0 flex items-center justify-center w-screen h-screen bg-white z-50">
        <div className="w-16 h-16 border-4 border-lime-500 border-t-gray-200 rounded-full animate-spin"></div>
      </div>
    );
  }

  return <>{children}</>;
}
 