

import { motion } from "motion/react";
import AllData from "../data/AllData";
import CountUp from "./CountUp";
import ieltsBuilding from "../assets/why-us/ielts-building.png";
import mockTest from "../assets/why-us/mock-test.png";
import supportTeacher from "../assets/why-us/support-teacher.png";
import affordablePrice from "../assets/why-us/affordable-price.png";

const gradients = {
  a: "bg-linear-to-br from-sky-400 via-blue-600 to-indigo-700",
  b: "bg-linear-to-tr from-blue-500 via-blue-600 to-indigo-800",
  c: "bg-linear-to-bl from-cyan-500 via-blue-600 to-blue-800",
};

function Card({ gradient, className = "", delay = 0, children }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, delay }}
      className={`relative overflow-hidden rounded-3xl text-white ${gradient} ${className}`}
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.25),transparent_60%)]" />
      {children}
    </motion.article>
  );
}

function ImageCard({ item, image, gradient, imgClass, className = "", delay }) {
  return (
    <Card
      gradient={gradient}
      delay={delay}
      className={`min-h-72 p-6 md:p-8 ${className}`}
    >
      <div className="relative z-10 max-w-[55%]">
        <h3 className="text-xl font-bold leading-snug md:text-2xl">
          {item.title}
        </h3>
        <p className="mt-3 text-sm leading-relaxed text-white/80">
          {item.text}
        </p>
      </div>
      <img
        src={image}
        alt=""
        draggable="false"
        className={`pointer-events-none absolute select-none ${imgClass}`}
      />
    </Card>
  );
}

export default function WhyUs() {
  const { title, ielts, mock, support, price, results } = AllData.whyUs;

  return (
    <section
      id="why-us"
      className="scroll-mt-24 overflow-hidden bg-white px-5 py-16 md:py-20"
    >
      <h2 className="mb-10 text-center text-2xl font-bold md:text-5xl">
        {title}
      </h2>

      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-4 lg:grid-cols-12 lg:grid-rows-[minmax(22rem,auto)_minmax(22rem,auto)_auto] lg:gap-6">
        {/* 1-karta: IELTS tizimi + 5 ta odam */}
        <Card
          gradient={gradients.a}
          className="min-h-72 px-6 pb-3 pt-6 md:px-8 md:pt-8 lg:col-span-7 lg:pb-8 relative"
        >
          <div className="relative z-10 lg:max-w-[58%]">
            <h3 className="text-xl font-bold leading-snug md:text-2xl">
              {ielts.title}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-white/80">
              {ielts.text}
            </p>

            <ul className="mt-6 flex flex-wrap gap-2">
              {ielts.people.map((p, i) => (
                <li
                  key={i}
                  className="flex items-center gap-2 rounded-full bg-white/15 py-1 pl-1 pr-3 backdrop-blur"
                >
                  <img
                    src={p.avatar}
                    alt={p.name}
                    className="size-8 rounded-full object-cover"
                  />
                  <div className="leading-tight">
                    <p className="text-xs font-medium">{p.name}</p>
                    <p className="text-[11px] text-white/70">{p.score}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <img
            src={ieltsBuilding}
            alt=""
            draggable="false"
            className="pointer-events-none absolute bottom-0 -right-10 h-44 w-auto hidden lg:block select-none  lg:h-[70%]"
          />
        </Card>

        {/* 2-karta: Mock */}
        <ImageCard
          item={mock}
          image={mockTest}
          gradient={gradients.b}
          delay={0.1}
          className="lg:col-span-5"
          imgClass="-right-8 top-12 w-[40%] max-w-none"
        />

        {/* 3-karta: Support teacher */}
        <ImageCard
          item={price}
          image={affordablePrice}
          gradient={gradients.a}
          delay={0.2}
          className="lg:col-span-5"
          imgClass="bottom-0 right-4 h-[75%] w-auto max-w-[45%] object-contain object-bottom"
        />

        {/* 4-karta: Narxlar */}
        <ImageCard
          item={support}
          image={supportTeacher}
          gradient={gradients.c}
          delay={0.1}
          className="lg:col-span-7 "
          imgClass="bottom-0 right-0 h-[92%] w-auto max-w-[48%] object-contain object-bottom"
        />

        {/* 5-karta: Natijalar */}
        <Card
          gradient={gradients.b}
          className="min-h-52 p-6 md:p-8 lg:col-span-12"
        >
          <div className="relative z-10 flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div className="max-w-xl">
              <h3 className="text-xl font-bold md:text-2xl">{results.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-white/80 md:text-base">
                {results.text}
              </p>
            </div>
            <div className="md:text-right">
              <p className="text-6xl font-bold md:text-8xl">
                <CountUp to={results.percent} suffix="%" />
              </p>
              <p className="text-white/80">{results.caption}</p>
            </div>
          </div>
        </Card>
      </div>
    </section>
  );
}
