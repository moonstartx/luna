// EXEMPLE LUNA · site de Claire (rangement à domicile, Angers), validé par Thomas le 16/12/2026.
// À reprendre : le niveau de finition (voir LISEZ-MOI.md). À ne jamais reprendre : les textes, les couleurs, cette mise en page telle quelle.
"use client";

import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";

export const WHATSAPP =
  "https://wa.me/33600000000?text=" +
  encodeURIComponent("Bonjour Claire, j'ai vu ton site. J'aimerais te parler de la pièce qui coince chez moi.");

const ease = [0.22, 1, 0.36, 1] as const;

function Nav() {
  return (
    <motion.header
      initial={{ opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.9, ease, delay: 0.2 }}
      className="absolute inset-x-0 top-0 z-30"
    >
      <div className="mx-auto flex max-w-[1360px] items-center justify-between px-5 py-5 md:px-10 md:py-7">
        <a href="#" className="flex items-center gap-2.5 text-[17px] font-medium tracking-[-0.01em] text-nuit">
          <span className="grid grid-cols-2 gap-[3px]" aria-hidden>
            <span className="size-[5px] rounded-full bg-brique" />
            <span className="size-[5px] rounded-full bg-nuit/70" />
            <span className="size-[5px] rounded-full bg-nuit/70" />
            <span className="size-[5px] rounded-full bg-nuit/70" />
          </span>
          Claire <span className="text-nuit/45">·</span> rangement
        </a>
        <nav className="hidden items-center gap-9 text-[15px] text-nuit/80 lg:flex">
          <a href="#methode" className="transition-colors hover:text-nuit">La méthode</a>
          <a href="#formules" className="transition-colors hover:text-nuit">Formules</a>
          <a href="#claire" className="transition-colors hover:text-nuit">Qui je suis</a>
          <a href="#questions" className="transition-colors hover:text-nuit">Questions</a>
        </nav>
        <a
          href={WHATSAPP}
          className="group inline-flex items-center gap-2 rounded-full bg-nuit px-4 py-2.5 text-[14px] font-medium text-tuffeau transition-colors hover:bg-ardoise md:px-5"
        >
          Écrire à Claire
          <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </a>
      </div>
    </motion.header>
  );
}

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "14%"]);

  const line = (delay: number) => ({
    initial: reduce ? false : { y: "105%" },
    animate: { y: "0%" },
    transition: { duration: 1.1, ease, delay },
  });

  return (
    <section ref={ref} className="relative isolate overflow-hidden bg-tuffeau md:h-[100svh] md:min-h-[680px] md:bg-tuffeau-2">
      <Nav />

      {/* Photo plein cadre : ordi en paysage, téléphone en portrait */}
      <motion.div style={{ y }} className="absolute inset-0 -z-10 hidden md:block">
        <motion.div
          initial={reduce ? false : { scale: 1.12 }}
          animate={{ scale: 1 }}
          transition={{ duration: 2.2, ease }}
          className="absolute inset-0"
        >
          <Image
            src="/photos/8580802.jpg"
            alt="Une femme assise par terre trie des vêtements dans des cartons, dans une pièce claire"
            fill
            loading="eager"
            fetchPriority="high"
            sizes="100vw"
            className="origin-[88%_55%] scale-[1.22] object-cover object-[80%_45%]"
          />
        </motion.div>
        {/* Voile tuffeau pour la lecture du titre */}
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(250,246,238,0.96)_0%,rgba(250,246,238,0.9)_34%,rgba(250,246,238,0.55)_50%,rgba(250,246,238,0)_66%)]" />
      </motion.div>

      <div className="mx-auto flex max-w-[1360px] flex-col px-5 pt-28 pb-10 md:h-full md:justify-end md:px-10 md:pt-0 md:pb-16">
        <motion.p
          initial={reduce ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease, delay: 0.35 }}
          className="mb-6 inline-flex w-fit items-center gap-2 rounded-full border border-nuit/15 bg-tuffeau/70 px-3.5 py-1.5 text-[13px] text-nuit/75 backdrop-blur-sm"
        >
          <span className="size-1.5 rounded-full bg-brique" />
          Rangement à domicile · Angers et 20 km autour
        </motion.p>

        <h1 className="max-w-[11ch] text-[clamp(3.1rem,7.4vw,7.6rem)] leading-[0.93] font-light tracking-[-0.045em] text-nuit">
          <span className="block overflow-hidden pb-[0.06em]">
            <motion.span className="block" {...line(0.45)}>Une maison</motion.span>
          </span>
          <span className="block overflow-hidden pb-[0.06em]">
            <motion.span className="block" {...line(0.58)}>qui respire.</motion.span>
          </span>
        </h1>

        <motion.div
          initial={reduce ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease, delay: 0.9 }}
          className="mt-6 max-w-[30rem] md:mt-8"
        >
          <p className="text-[clamp(1.25rem,1.7vw,1.6rem)] leading-[1.25] font-light tracking-[-0.015em] text-nuit/70">
            Sans y passer tes week-ends.
          </p>
          <p className="mt-4 text-[16px] leading-[1.6] text-nuit/70 md:text-[17px]">
            Je viens chez toi un mercredi ou un samedi matin. On trie ensemble, pièce par pièce, et je te laisse un
            système simple qui tient. Même avec des enfants.
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <a
              href={WHATSAPP}
              className="group inline-flex items-center gap-2.5 rounded-full bg-brique py-3.5 pr-5 pl-6 text-[15px] font-medium text-tuffeau shadow-[0_8px_30px_-10px_rgba(180,71,42,0.7)] transition-colors hover:bg-brique-2"
            >
              Écrire à Claire sur WhatsApp
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href="#formules"
              className="inline-flex items-center rounded-full border border-nuit/20 px-5 py-3.5 text-[15px] text-nuit transition-colors hover:border-nuit/50"
            >
              Voir les formules
            </a>
          </div>
        </motion.div>
      </div>

      {/* Téléphone : la photo sous le texte, avec la carte qui la chevauche */}
      <motion.div
        initial={reduce ? false : { opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.1, ease, delay: 0.7 }}
        className="px-5 pb-12 md:hidden"
      >
        <div className="relative aspect-[4/5] overflow-hidden rounded-[24px]">
          <Image
            src="/photos/8581019.jpg"
            alt="Une femme assise par terre trie des vêtements dans des cartons, dans une pièce claire"
            fill
            loading="eager"
            sizes="100vw"
            className="object-cover object-[60%_75%]"
          />
          <a
            href={WHATSAPP}
            className="absolute inset-x-3 bottom-3 flex items-center gap-3 rounded-2xl bg-tuffeau/90 p-2.5 pr-4 backdrop-blur-md"
          >
            <span className="relative size-14 shrink-0 overflow-hidden rounded-xl">
              <Image src="/photos/8580727.jpg" alt="" fill sizes="60px" className="object-cover" />
            </span>
            <span className="text-[13px] leading-[1.4] text-nuit/80">
              <span className="block text-brique">Offre de lancement</span>
              <span className="font-medium text-nuit">90 € la matinée de 3 h</span>, pour les 3 premières familles
            </span>
          </a>
        </div>
      </motion.div>

      {/* Carte flottante qui chevauche la photo */}
      <motion.a
        href={WHATSAPP}
        initial={reduce ? false : { opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.1, ease, delay: 1.25 }}
        className="group absolute right-5 bottom-6 hidden w-[330px] items-center gap-4 rounded-2xl bg-tuffeau/85 p-3 pr-5 shadow-[0_20px_60px_-25px_rgba(31,43,51,0.45)] ring-1 ring-white/60 backdrop-blur-md md:flex lg:right-10 lg:bottom-16"
      >
        <span className="relative size-[76px] shrink-0 overflow-hidden rounded-xl">
          <Image src="/photos/8580727.jpg" alt="" fill sizes="80px" className="object-cover" />
        </span>
        <span className="text-[14px] leading-[1.45] text-nuit/80">
          <span className="block text-[13px] text-brique">Offre de lancement</span>
          <span className="block font-medium text-nuit">90 € la matinée de 3 h</span>
          pour les 3 premières familles
        </span>
      </motion.a>
    </section>
  );
}
