"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";
import { useReducedMotion } from "@/lib/useReducedMotion";
import { useI18n } from "@/components/i18n/I18nProvider";
import { SearchIcon, HammerIcon, KeyIcon } from "lucide-react";

gsap.registerPlugin(ScrollTrigger, DrawSVGPlugin);

const STEPS = [
  {
    num: "1",
    icon: <SearchIcon width={44} height={44} stroke="#c8a96e"/>,
  },
  {
    num: "2",
    icon: <HammerIcon width={44} height={44} stroke="#c8a96e"/>,
  },
  {
    num: "3",
    icon: <KeyIcon width={44} height={44} stroke="#c8a96e"/>,
  },
];

export default function ProcessSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const lineRef = useRef<SVGLineElement>(null);
  const stepsRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const { t } = useI18n();
  const p = t.home.process;

  useEffect(() => {
    if (reducedMotion) return;
    const ctx = gsap.context(() => {
      // Draw SVG line
      if (lineRef.current) {
        gsap.fromTo(
          lineRef.current,
          { drawSVG: "0%" },
          {
            drawSVG: "100%",
            duration: 1.2,
            ease: "power2.inOut",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 70%",
              once: true,
            },
          }
        );
      }

      // Stagger steps
      if (stepsRef.current?.children) {
        gsap.fromTo(
          Array.from(stepsRef.current.children),
          { autoAlpha: 0, y: 24 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.7,
            stagger: 0.2,
            ease: "power3.out",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 70%",
              once: true,
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="bg-creme py-20 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-14">
          <div className="label-upper text-brun text-[9px] mb-3">{p.kicker}</div>
          <h2 className="text-noir-bois">
            {p.title1}<br className="hidden md:block" /> {p.title2}
          </h2>
          <div className="dore-line mx-auto mt-4" />
        </div>

        <div className="relative">
          {/* Ligne de liaison (desktop) — centrée verticalement sur les icônes */}
          <div
            className="absolute left-[16.666%] right-[16.666%] hidden md:block h-px pointer-events-none"
            style={{ top: "5rem" }}
          >
            <svg className="w-full h-full overflow-visible" preserveAspectRatio="none">
              <line
                ref={lineRef}
                x1="0" y1="0" x2="100%" y2="0"
                stroke="#776a52"
                strokeWidth="0.5"
                strokeDasharray="4 4"
              />
            </svg>
          </div>

          <div ref={stepsRef} className="grid grid-cols-1 md:grid-cols-3 gap-10 relative">
            {STEPS.map((step, i) => (
              <div key={step.num} className="flex flex-col items-center text-center opacity-0">
                <div className="relative z-10 mb-6 w-32 h-32 md:w-40 md:h-40 bg-creme flex items-center justify-center">
                  {step.icon}
                </div>
                <h3 className="text-noir-bois font-serif mb-3">{p.steps[i].title}</h3>
                <p className="text-muted max-w-xs">{p.steps[i].desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Assurance note */}
        <div className="mt-14 bg-beige border border-beige-card p-6 text-center max-w-3xl mx-auto">
          <p className="text-muted text-texte leading-relaxed">
            {p.insuranceBefore} <strong className="text-dore">{p.insuranceRc}</strong> {p.insuranceAnd}{" "}
            <strong className="text-dore">{p.insuranceDecennale}</strong> {p.insuranceAfter}
          </p>
        </div>
      </div>
    </section>
  );
}
