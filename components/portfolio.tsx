"use client";

import { useCallback, useRef, useState } from "react";
import { AnimatePresence } from "framer-motion";
import GreetingScreen from "@/components/GreetingScreen";
import About from "@/components/about";
import Band from "@/components/band";
import Certificates from "@/components/certificates";
import Contact from "@/components/contact";
import DeskGame from "@/components/desk-game";
import Experience from "@/components/experience";
import Hero from "@/components/hero";
import Footer from "@/components/layout/footer";
import Navbar from "@/components/layout/navbar";
import Projects from "@/components/projects";
import Toolbox from "@/components/toolbox";
import FloatingAudioPlayer from "@/components/ui/floating-audio-player";
import ToastNotification from "@/components/ui/toast-notification";

const TOAST_DURATION = 3500;

interface PortfolioProps {
  photo: string | null;
  certificateImages: (string | null)[];
}

export default function Portfolio({ photo, certificateImages }: PortfolioProps) {
  const [isGreeting, setIsGreeting] = useState(true);
  const [toast, setToast] = useState<string | null>(null);
  const toastTimer = useRef<number>(undefined);

  const showToast = useCallback((message: string) => {
    clearTimeout(toastTimer.current);
    setToast(message);
    toastTimer.current = window.setTimeout(() => setToast(null), TOAST_DURATION);
  }, []);
  const finishGreeting = useCallback(() => setIsGreeting(false), []);

  return (
    <>
      <AnimatePresence>{isGreeting && <GreetingScreen onComplete={finishGreeting} />}</AnimatePresence>
      <ToastNotification message={toast} />
      <Navbar onToast={showToast} />
      <main id="main" tabIndex={-1} className="outline-none">
        <Hero isOpen={!isGreeting} />
        <Band tone="tint" after="plain"><About photo={photo} /></Band>
        <Band tone="plain" after="tint" isFlipped>
          <Projects />
          <DeskGame />
        </Band>
        <Band tone="tint" after="plain"><Experience /></Band>
        <Band tone="plain" after="tint" isFlipped><Toolbox /></Band>
        <Band tone="tint" after="plain"><Certificates images={certificateImages} /></Band>
        <Band tone="deep" after="tint" isFlipped><Contact onToast={showToast} /></Band>
      </main>
      <div className="tone-deep"><Footer /></div>
      <FloatingAudioPlayer />
    </>
  );
}
