// EXEMPLE LUNA · site de Claire (rangement à domicile, Angers), validé par Thomas le 16/12/2026.
// À reprendre : le niveau de finition (voir LISEZ-MOI.md). À ne jamais reprendre : les textes, les couleurs, cette mise en page telle quelle.
"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { WHATSAPP } from "./Hero";

const ease = [0.22, 1, 0.36, 1] as const;

const etapes = [
  {
    n: "01",
    titre: "Trier, ensemble",
    texte:
      "Pièce par pièce, à côté de toi. C'est toi qui décides de ce qui reste. Zéro jugement sur le bazar : j'ai deux enfants, je connais.",
    src: "/photos/8581413.jpg",
    alt: "Des cartons de tri dans une pièce claire, près d'un vase d'herbes sèches",
    pos: "object-[50%_70%]",
  },
  {
    n: "02",
    titre: "Ranger, avec ce que tu as",
    texte:
      "Une place pour chaque chose, et des étiquettes que même les enfants savent lire. On réutilise tes boîtes. Une liste d'achat si besoin.",
    src: "/photos/8580763.jpg",
    alt: "Une femme range des bocaux dans un placard de cuisine",
    pos: "object-[35%_50%]",
  },
  {
    n: "03",
    titre: "Tenir, en 10 minutes",
    texte:
      "Je te laisse une routine écrite de 10 minutes par jour, que toute la famille peut suivre. Tu sais refaire seule.",
    src: "/photos/8580742.jpg",
    alt: "Des bocaux bien alignés dans un placard blanc",
    pos: "object-[50%_45%]",
  },
];

export default function Methode() {
  const reduce = useReducedMotion();
  return (
    <section id="methode" className="relative bg-nuit py-24 text-tuffeau md:py-36">
      <div className="mx-auto max-w-[1360px] px-5 md:px-10">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div>
            <motion.p
              initial={reduce ? false : { opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease }}
              className="mb-6 w-fit rounded-full bg-tuffeau/10 px-3.5 py-1.5 text-[13px] text-tuffeau/80"
            >
              La méthode
            </motion.p>
            <h2 className="text-[clamp(2.8rem,6.4vw,6.4rem)] leading-[0.95] font-light tracking-[-0.045em]">
              {["Trier.", "Ranger.", "Tenir."].map((w, i) => (
                <span key={w} className="inline-block overflow-hidden pr-[0.22em] pb-[0.06em] align-bottom">
                  <motion.span
                    className={`inline-block ${i === 2 ? "text-[#e9a58f]" : ""}`}
                    initial={reduce ? false : { y: "105%" }}
                    whileInView={{ y: "0%" }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.1, ease, delay: 0.08 * i }}
                  >
                    {w}
                  </motion.span>
                </span>
              ))}
            </h2>
          </div>
          <motion.p
            initial={reduce ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease, delay: 0.25 }}
            className="max-w-[23rem] text-[17px] leading-[1.6] text-tuffeau/65"
          >
            Trois heures chez toi, un mercredi ou un samedi matin. Puis dix minutes par jour pour que ça tienne.
          </motion.p>
        </div>

        <div className="mt-16 grid gap-10 md:mt-24 md:grid-cols-3 md:gap-6 lg:gap-8">
          {etapes.map((e, i) => (
            <motion.article
              key={e.n}
              initial={reduce ? false : { opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10% 0px" }}
              transition={{ duration: 1.1, ease, delay: i * 0.12 }}
              className={`group ${i === 1 ? "md:mt-20" : ""} ${i === 2 ? "md:mt-40" : ""}`}
            >
              <div className="relative aspect-[4/5] overflow-hidden rounded-[22px]">
                <Image
                  src={e.src}
                  alt={e.alt}
                  fill
                  sizes="(min-width: 768px) 33vw, 100vw"
                  className={`object-cover ${e.pos} transition-transform duration-[1.4s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]`}
                />
                <span className="absolute top-4 left-4 rounded-full bg-nuit/55 px-3 py-1 text-[13px] text-tuffeau backdrop-blur-md">
                  {e.n}
                </span>
              </div>
              <h3 className="mt-6 text-[clamp(1.4rem,2vw,1.85rem)] leading-[1.15] font-normal tracking-[-0.025em]">
                {e.titre}
              </h3>
              <p className="mt-3 max-w-[24rem] text-[16px] leading-[1.6] text-tuffeau/60">{e.texte}</p>
            </motion.article>
          ))}
        </div>

        <div className="mt-20 flex flex-col items-start gap-5 border-t border-tuffeau/12 pt-10 md:mt-28 md:flex-row md:items-center md:justify-between">
          <p className="max-w-[34rem] text-[clamp(1.2rem,1.7vw,1.5rem)] leading-[1.3] font-light tracking-[-0.02em] text-tuffeau/85">
            On commence par un appel de 15 minutes, offert. Tu me parles de la pièce qui coince, on fixe ta matinée.
          </p>
          <a
            href={WHATSAPP}
            className="group inline-flex shrink-0 items-center gap-2.5 rounded-full bg-brique py-3.5 pr-5 pl-6 text-[15px] font-medium text-tuffeau transition-colors hover:bg-brique-2"
          >
            Écrire à Claire sur WhatsApp
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
          </a>
        </div>
      </div>
    </section>
  );
}
