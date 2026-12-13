"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useReducedMotion } from "@/lib/useReducedMotion";
import { useI18n } from "@/components/i18n/I18nProvider";

gsap.registerPlugin(ScrollTrigger);

export default function UniversSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const { t } = useI18n();
  const u = t.home.univers;

  useEffect(() => {
    if (reducedMotion) return;
    const ctx = gsap.context(() => {
      // Image parallax
      gsap.fromTo(
        imageRef.current,
        { yPercent: -8 },
        {
          yPercent: 8,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        }
      );

      // Text slide in
      gsap.fromTo(
        textRef.current,
        { autoAlpha: 0, x: 40 },
        {
          autoAlpha: 1,
          x: 0,
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 75%",
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="bg-creme py-20 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-14 items-center">
        {/* Image */}
        <div ref={imageRef} className="relative aspect-[4/3] overflow-hidden rounded-sm">
          <Image
            src="/images/accueil/1-meilleur-artisant-terrasse-bois-nice-mandelieu-fayence-2048x1366.jpeg"
            alt={u.imageAlt}
            fill
            className="object-cover"
            sizes="(max-width: 1920px) 100vw, 50vw"
            loading="eager"
          />
        </div>

        {/* Text */}
        <div ref={textRef} className="opacity-0">
          <div className="label-upper text-brun text-[9px] mb-3">{u.kicker}</div>
          <h2 className="text-noir-bois mb-4">
            {u.title1}<br />{u.title2}
          </h2>
          <div className="dore-line mb-6" />
          <p className="text-muted mb-4">
            {u.p1Before}<strong className="text-dore">Univers Terrasses Bois</strong>{u.p1After}
          </p>
          <p className="text-muted">{u.p2}</p>
        </div>
      </div>
    </section>
  );
}
