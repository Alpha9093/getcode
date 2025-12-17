import React, { useState } from 'react';
import { Background } from './components/Background';
import { Header } from './components/Header';
import { MainAction } from './components/MainAction';
import { Popup } from './components/Popup';
import { SubscribeSection } from './components/SubscribeSection';
import { AnimatePresence } from 'framer-motion';

const CODES = ["HARAMI-AX29", "HARAMI-QK77", "HARAMI-91LM"];

export default function App() {
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const [currentCode, setCurrentCode] = useState("");

  const handleGenerateCode = () => {
    // Select a random code from the array
    const randomIndex = Math.floor(Math.random() * CODES.length);
    setCurrentCode(CODES[randomIndex]);
    setIsPopupOpen(true);
  };

  const handleClosePopup = () => {
    setIsPopupOpen(false);
  };

  return (
    <div className="relative min-h-screen w-full overflow-hidden text-white font-sans selection:bg-pink-500 selection:text-white">
      {/* 1. Background: Animated gradient */}
      <Background />

      <div className="relative z-10 flex flex-col items-center justify-between min-h-screen px-4 py-8 md:py-12">
        {/* 7. Logo: Placeholder at top */}
        <Header />

        <main className="flex flex-col items-center justify-center w-full max-w-md gap-8">
           {/* 2. Section: Get Harami Code Button */}
          <MainAction onGenerate={handleGenerateCode} />
        </main>

        {/* 6. YouTube Subscribe Button (Footer area) */}
        <SubscribeSection />
      </div>

      {/* 3, 4, 5. Popup Logic */}
      <AnimatePresence>
        {isPopupOpen && (
          <Popup 
            isOpen={isPopupOpen} 
            code={currentCode} 
            onClose={handleClosePopup} 
          />
        )}
      </AnimatePresence>
    </div>
  );
}