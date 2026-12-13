"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useReducedMotion } from "@/lib/useReducedMotion";
import { useI18n } from "@/components/i18n/I18nProvider";

gsap.registerPlugin(ScrollTrigger);


export default function FaqSection() {
  const [open, setOpen] = useState<number | null>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const answersRef = useRef<(HTMLElement | null)[]>([]);
  const reducedMotion = useReducedMotion();
  const { t } = useI18n();

  useEffect(() => {
    if (reducedMotion) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        sectionRef.current,
        { autoAlpha: 0, y: 24 },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.8,
          scrollTrigger: { trigger: sectionRef.current, start: "top 80%", once: true },
        }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, [reducedMotion]);

  const toggle = (i: number) => {
    const prevOpen = open;
    setOpen(open === i ? null : i);

    if (reducedMotion) return;

    if (prevOpen !== null && answersRef.current[prevOpen]) {
      gsap.to(answersRef.current[prevOpen], { height: 0, duration: 0.3, ease: "power2.inOut" });
    }
    if (open !== i && answersRef.current[i]) {
      gsap.fromTo(
        answersRef.current[i],
        { height: 0 },
        { height: "auto", duration: 0.35, ease: "power2.inOut" }
      );
    }
  };

  return (
    <section
      ref={sectionRef}
      className="bg-creme py-20"
      style={reducedMotion ? undefined : { opacity: 0 }}
    >
      <div className="max-w-3xl mx-auto px-6">
        <div className="text-center mb-12">
          <div className="label-upper text-brun text-[9px] mb-3" aria-hidden="true">{t.home.faq.kicker}</div>
          <h2 className="text-noir-bois">{t.home.faq.title}</h2>
          <div className="dore-line mx-auto mt-4" aria-hidden="true" />
        </div>

        <dl className="flex flex-col gap-2">
          {t.home.faq.items.map((faq, i) => {
            const isOpen = open === i;
            const answerId = `faq-answer-${i}`;
            const buttonId = `faq-btn-${i}`;

            return (
              <div
                key={i}
                className={`border transition-colors ${
                  isOpen ? "border-dore bg-beige" : "border-beige-card bg-white"
                }`}
              >
                <dt>
                  <button
                    id={buttonId}
                    className="w-full flex items-center justify-between px-5 py-4 cursor-pointer text-left"
                    onClick={() => toggle(i)}
                    aria-expanded={isOpen}
                    aria-controls={answerId}
                  >
                    <span className="text-noir-bois pr-4">{faq.q}</span>
                    <span
                      aria-hidden="true"
                      className={`text-dore text-xl leading-none flex-shrink-0 transition-transform duration-300 ${
                        isOpen ? "rotate-45" : ""
                      }`}
                    >
                      +
                    </span>
                  </button>
                </dt>

                <dd
                  id={answerId}
                  role="region"
                  aria-labelledby={buttonId}
                  ref={(el) => { answersRef.current[i] = el; }}
                  className="overflow-hidden"
                  style={{ height: reducedMotion ? (isOpen ? "auto" : 0) : 0 }}
                >
                  <p className="px-5 pb-4 text-muted">{faq.a}</p>
                </dd>
              </div>
            );
          })}
        </dl>
      </div>
    </section>
  );
}
