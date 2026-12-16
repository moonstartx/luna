// EXEMPLE LUNA · site de Claire (rangement à domicile, Angers), validé par Thomas le 16/12/2026.
// À reprendre : le niveau de finition (voir LISEZ-MOI.md). À ne jamais reprendre : les textes, les couleurs, cette mise en page telle quelle.
"use client";

import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "motion/react";
import { useRef } from "react";
import { ArrowRight } from "lucide-react";
import { WHATSAPP } from "./Hero";

const ease = [0.22, 1, 0.36, 1] as const;

const phrases = [
  {
    q: "« J'en peux plus de chercher mes affaires le matin. »",
    d: "Les clés, le doudou, le chargeur. Et on part déjà en retard.",
  },
  {
    q: "« J'ai essayé Marie Kondo, ça a tenu 2 semaines. »",
    d: "Une méthode générale, pas pensée pour ta maison ni pour une vie avec enfants.",
  },
  {
    q: "« Je range en crise le samedi. Lundi, tout est reparti. »",
    d: "Des week-ends entiers, pour un rangement qui ne tient pas.",
  },
];

function Floating({
  src,
  alt,
  className,
  y,
  ratio,
  pos = "",
}: {
  src: string;
  alt: string;
  className: string;
  y: MotionValue<string>;
  ratio: string;
  pos?: string;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.figure style={{ y }} className={`absolute hidden lg:block ${className}`}>
      <motion.div
        initial={reduce ? false : { opacity: 0, scale: 0.94 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, margin: "-15% 0px" }}
        transition={{ duration: 1.2, ease }}
        className={`relative w-full overflow-hidden rounded-[26px] ${ratio}`}
      >
        <Image src={src} alt={alt} fill sizes="320px" className={`object-cover ${pos}`} />
      </motion.div>
    </motion.figure>
  );
}

export default function Reconnais() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const slow = useTransform(scrollYProgress, [0, 1], reduce ? ["0px", "0px"] : ["60px", "-60px"]);
  const fast = useTransform(scrollYProgress, [0, 1], reduce ? ["0px", "0px"] : ["140px", "-140px"]);
  const mid = useTransform(scrollYProgress, [0, 1], reduce ? ["0px", "0px"] : ["100px", "-40px"]);

  return (
    <section ref={ref} className="relative overflow-hidden bg-tuffeau pt-6 pb-20 md:py-40">
      <Floating
        src="/photos/8580739.jpg"
        alt="Des cartons de tri remplis de vêtements"
        className="top-[16%] left-[3.5%] w-[clamp(220px,19vw,300px)]"
        ratio="aspect-[4/5]"
        y={slow}
      />
      <Floating
        src="/photos/8581014.jpg"
        alt="Une liste de choses à ranger sur un bloc-notes"
        className="top-[6%] right-[4%] w-[clamp(210px,17vw,270px)]"
        ratio="aspect-[5/4]"
        y={fast}
      />
      <Floating
        src="/photos/8580724.jpg"
        alt="Des bocaux alignés sur un plan de travail"
        pos="object-[50%_88%]"
        className="right-[11%] bottom-[7%] w-[clamp(170px,13vw,210px)]"
        ratio="aspect-square"
        y={mid}
      />

      <div className="relative mx-auto max-w-[620px] px-5 text-center">
        {/* Téléphone : 2 photos en tête de section */}
        <div className="mb-10 grid grid-cols-2 gap-3 lg:hidden">
          <div className="relative aspect-[4/5] overflow-hidden rounded-2xl">
            <Image src="/photos/8580739.jpg" alt="Des cartons de tri remplis de vêtements" fill sizes="50vw" className="object-cover" />
          </div>
          <div className="relative mt-10 aspect-[4/5] overflow-hidden rounded-2xl">
            <Image src="/photos/8581014.jpg" alt="Une liste de choses à ranger sur un bloc-notes" fill sizes="50vw" className="object-cover" />
          </div>
        </div>

        <motion.p
          initial={reduce ? false : { opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease }}
          className="mx-auto mb-6 w-fit rounded-full bg-brique/10 px-3.5 py-1.5 text-[13px] text-brique"
        >
          Tu te reconnais ?
        </motion.p>
        <motion.h2
          initial={reduce ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease, delay: 0.05 }}
          className="text-[clamp(2.4rem,4.6vw,4.4rem)] leading-[1] font-light tracking-[-0.04em] text-balance text-nuit"
        >
          Les matins où tout se cherche.
        </motion.h2>
        <motion.p
          initial={reduce ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease, delay: 0.12 }}
          className="mx-auto mt-6 max-w-[27rem] text-[17px] leading-[1.6] text-nuit/65"
        >
          Tu gères tout au travail. À la maison, rien ne reste à sa place. Et ce n'est pas faute d'avoir essayé.
        </motion.p>

        <ul className="mt-14 text-left md:mt-16">
          {phrases.map((p, i) => (
            <motion.li
              key={p.q}
              initial={reduce ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10% 0px" }}
              transition={{ duration: 0.9, ease, delay: i * 0.08 }}
              className="border-t border-nuit/12 py-6 last:border-b md:py-7"
            >
              <p className="text-[clamp(1.25rem,1.9vw,1.6rem)] leading-[1.25] tracking-[-0.02em] text-nuit">{p.q}</p>
              <p className="mt-2 text-[15px] leading-[1.55] text-nuit/55">{p.d}</p>
            </motion.li>
          ))}
        </ul>

        <motion.a
          href={WHATSAPP}
          initial={reduce ? false : { opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.2 }}
          className="group mt-12 inline-flex items-center gap-2 text-[16px] font-medium text-nuit underline decoration-nuit/25 underline-offset-[6px] transition-colors hover:decoration-brique"
        >
          Ça te parle ? Raconte-moi la pièce qui coince
          <ArrowRight className="size-4 text-brique transition-transform group-hover:translate-x-1" />
        </motion.a>
      </div>
    </section>
  );
}
