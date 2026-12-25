import { motion } from "motion/react";
import { Sparkles } from "lucide-react";
import { ReactLenis } from "lenis/react";
import "lenis/dist/lenis.css";
import heroDesktop from "../assets/heroDesktop.png";
import heroMobile from "../assets/heroMobile.png";

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay },
});

export default function Hero() {
  return (
    <ReactLenis root options={{ lerp: 0.1, anchors: true }}>
      <section
        id="home"
        className="relative flex min-h-dvh scroll-mt-24 items-end overflow-hidden px-5 pb-10 pt-28"
      >
        <picture>
          <source media="(min-width: 768px)" srcSet={heroDesktop} />
          <img
            src={heroMobile}
            alt=""
            fetchPriority="high"
            className="absolute inset-0 -z-10 h-full w-full object-cover opacity-60"
          />
        </picture>

        <div className="absolute inset-0 -z-10 bg-linear-to-t from-ink/85 via-ink/40 to-ink/30" />

        <div className="mx-auto w-full max-w-7xl text-center text-white md:text-left">
          <motion.h1
            {...fadeUp(0.1)}
            className="text-4xl font-medium md:text-5xl md:font-bold  lg:text-6xl lg:w-180"
          >
            Yuqori natijalar
            <br />{" "}
            <span className="bg-linear-to-r from-blue-400 via-sky-400 to-cyan-200 bg-clip-text text-transparent text-5xl lg:text-7xl md:text-6xl font-extrabold">
              kuchli
            </span>{" "}
            o‘qituvchilardan boshlanadi
          </motion.h1>

          <motion.p
            {...fadeUp(0.2)}
            className="mx-auto mt-4 max-w-md text-gray-300 md:mx-0 md:max-w-xl md:text-lg"
          >
            Bolalar va kattalar uchun ingliz tili, IELTS, CEFR va Milliy
            sertifikat kurslari. Sinov darsi — bepul.
          </motion.p>

          <motion.div {...fadeUp(0.3)} className="mt-8">
            <a
              href="#contact"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-brand px-8 py-4 text-lg font-medium text-white transition bg-blue-500 hover:bg-brand-dark active:scale-95 md:w-auto md:bg-accent md:text-ink md:hover:brightness-95"
            >
              <Sparkles size={20} />
              Birinchi bepul darsga yozilish
            </a>
          </motion.div>
        </div>
      </section>
    </ReactLenis>
  );
}
