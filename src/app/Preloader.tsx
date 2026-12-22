"use client";

import { useEffect, useState, type ReactNode } from "react";

const greetings = [
  "Hello",
  "नमस्ते",
  "こんにちは",
  "Bonjour",
  "Hola",
  "Guten Tag",
  "Ciao",
  "Olá",
  "Привет",
  "مرحبا",
  "ਸਤ ਸ੍ਰੀ ਅਕਾਲ",
];

type PreloaderProps = {
  children: ReactNode;
};

export default function Preloader({ children }: PreloaderProps) {
  const [progress, setProgress] = useState(1);

  const [phase, setPhase] = useState<"loading" | "hello" | "reveal" | "done">(
    "loading",
  );

  const [helloIndex, setHelloIndex] = useState(0);

  // Loading percentage
  useEffect(() => {
    const progressTimer = setInterval(() => {
      setProgress((current) => {
        if (current >= 100) {
          clearInterval(progressTimer);
          setPhase("hello");
          return 100;
        }

        return current + 1;
      });
    }, 10);

    return () => clearInterval(progressTimer);
  }, []);

  // Fast greeting sequence
  useEffect(() => {
    if (phase !== "hello") return;

    const helloTimer = setTimeout(() => {
      if (helloIndex < greetings.length - 1) {
        setHelloIndex((current) => current + 1);
      } else {
        setPhase("reveal");
      }
    }, 130);

    return () => clearTimeout(helloTimer);
  }, [phase, helloIndex]);

  // Center light reveal
  useEffect(() => {
    if (phase !== "reveal") return;

    const revealTimer = setTimeout(() => {
      setPhase("done");
    }, 650);

    return () => clearTimeout(revealTimer);
  }, [phase]);

  return (
    <>
      {/* Home page stays hidden until preloader finishes */}
      <div
        style={{
          visibility: phase === "done" ? "visible" : "hidden",
          opacity: phase === "done" ? 1 : 0,
          backgroundColor: "#F4F2ED",
        }}
      >
        {children}
      </div>

      {/* Preloader */}
      {phase !== "done" && (
        <div
          className="fixed inset-0 z-[9999] flex items-center justify-center overflow-hidden"
          style={{
            backgroundColor: phase === "reveal" ? "transparent" : "#242424",
            transition: "background-color 400ms ease",
          }}
        >
          {/* Expanding center light */}
          <div
            className="absolute left-1/2 top-1/2 rounded-full bg-[#F4F2ED]"
            style={{
              width: "32px",
              height: "32px",
              opacity: phase === "reveal" ? 1 : 0,
              transform:
                phase === "reveal"
                  ? "translate(-50%, -50%) scale(100)"
                  : "translate(-50%, -50%) scale(0)",
              transition:
                "transform 900ms cubic-bezier(0.76, 0, 0.24, 1), opacity 100ms ease",
            }}
          />

          {/* Loading and greetings */}
          {phase !== "reveal" && (
            <div className="relative z-10 flex flex-col items-center">
              {phase === "loading" ? (
                <>
                  <div
                    role="status"
                    className="flex items-center gap-5 rounded-full border border-white/20 px-7 py-4"
                  >
                    <span className="text-[11px] tracking-[0.3em] text-white/60">
                      LOADING
                    </span>

                    <span className="text-2xl font-light tabular-nums text-[#F4F2ED]">
                      {progress}%
                    </span>
                  </div>

                  <div className="mt-5 h-[2px] w-48 overflow-hidden bg-white/10">
                    <div
                      className="h-full bg-[#F4F2ED] transition-all duration-100"
                      style={{ width: `${progress}%` }}
                    />
                  </div>
                </>
              ) : (
                <h1
                  key={helloIndex}
                  className="animate-[greetingIn_250ms_ease_both] text-5xl font-light tracking-wide text-[#F4F2ED] md:text-7xl"
                >
                  {greetings[helloIndex]}
                </h1>
              )}
            </div>
          )}

          <style jsx>{`
            @keyframes greetingIn {
              from {
                opacity: 0;
                transform: translateY(12px);
              }
              to {
                opacity: 1;
                transform: translateY(0);
              }
            }
          `}</style>
        </div>
      )}
    </>
  );
}
