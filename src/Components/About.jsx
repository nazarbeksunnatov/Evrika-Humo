// import { useEffect, useRef, useState } from "react";
// import { AnimatePresence, animate, motion, useInView } from "motion/react";
// import { Play, X } from "lucide-react";
// import AllData from "../data/AllData";
// import { ReactLenis } from "lenis/react";
// import "lenis/dist/lenis.css";
// import aboutVideo from "../assets/video.mp4";
// import shape1 from "../assets/shapes/shape-1.png";
// import shape2 from "../assets/shapes/shape-2.png";
// import shape3 from "../assets/shapes/shape-3.png";
// import shape4 from "../assets/shapes/shape-4.png";
// import shape5 from "../assets/shapes/shape-5.png";

// const shapes = [shape1, shape2, shape3, shape4, shape5];

// function CountUp({ to, suffix = "", duration = 2 }) {
//   const ref = useRef(null);
//   const isInView = useInView(ref, { once: true, amount: 0.5 });
//   const [value, setValue] = useState(0);

//   useEffect(() => {
//     if (!isInView) return;
//     const controls = animate(0, to, {
//       duration,
//       ease: "easeOut",
//       onUpdate: (latest) => setValue(Math.round(latest)),
//     });
//     return () => controls.stop();
//   }, [isInView, to, duration]);

//   return (
//     <span ref={ref}>
//       {value.toLocaleString("ru-RU")}
//       {suffix}
//     </span>
//   );
// }

// export default function About() {
//   const [isVideoOpen, setIsVideoOpen] = useState(false);
//   const closeVideo = () => setIsVideoOpen(false);

//   useEffect(() => {
//     if (!isVideoOpen) return;
//     const onKey = (e) => e.key === "Escape" && setIsVideoOpen(false);
//     window.addEventListener("keydown", onKey);
//     document.body.style.overflow = "hidden";
//     return () => {
//       window.removeEventListener("keydown", onKey);
//       document.body.style.overflow = "";
//     };
//   }, [isVideoOpen]);

//   return (
//     <ReactLenis root options={{ lerp: 0.1, anchors: true }}>
//       <>
//         <section
//           id="about"
//           className="scroll-mt-24 overflow-hidden bg-[#f2f2f2] px-5 py-16 md:py-20"
//         >
//           <h2 className="mb-10 text-center text-3xl font-bold uppercase md:text-4xl">
//             Biz haqimizda
//           </h2>

//           <div className="mx-auto grid max-w-7xl gap-4 lg:grid-cols-2 lg:gap-6">
//             <motion.div
//               initial={{ opacity: 0, x: -60 }}
//               whileInView={{ opacity: 1, x: 0 }}
//               viewport={{ once: true, amount: 0.3 }}
//               transition={{ duration: 0.7 }}
//               className="relative aspect-video overflow-hidden rounded-3xl bg-black lg:aspect-auto"
//             >
//               <video
//                 src={`${aboutVideo}#t=0.1`}
//                 muted
//                 playsInline
//                 preload="metadata"
//                 className="absolute -left-1.5 -top-1.5 h-[calc(100%+12px)] w-[calc(100%+12px)] max-w-none object-cover"
//               />
//               <button
//                 type="button"
//                 onClick={() => setIsVideoOpen(true)}
//                 aria-label="Videoni ko‘rish"
//                 className="group absolute inset-0 grid place-items-center"
//               >
//                 <span className="grid size-16 place-items-center rounded-full bg-black/50 text-white backdrop-blur transition group-hover:scale-110">
//                   <Play size={28} fill="currentColor" />
//                 </span>
//               </button>
//             </motion.div>

//             <div className="grid grid-cols-2 gap-4 lg:grid-cols-6 lg:gap-6">
//               {AllData.stats.map((s, i) => (
//                 <motion.div
//                   key={s.label}
//                   initial={{ opacity: 0, x: 60 }}
//                   whileInView={{ opacity: 1, x: 0 }}
//                   viewport={{ once: true, amount: 0.3 }}
//                   transition={{ duration: 0.6, delay: i * 0.2 }}
//                   className={`group relative min-h-36 overflow-hidden rounded-3xl bg-white p-5 lg:min-h-44 ${
//                     i < 3 ? "lg:col-span-2" : "lg:col-span-3"
//                   } ${i === 4 ? "col-span-2" : ""}`}
//                 >
//                   <div className="relative z-10">
//                     <p className="text-muted text-gray-800">{s.label}</p>
//                     <p className="mt-1 text-2xl font-medium md:text-3xl">
//                       <CountUp to={s.value} suffix={s.suffix} />
//                     </p>
//                     {s.note && (
//                       <p className="text-sm text-muted/70">{s.note}</p>
//                     )}
//                   </div>

//                   <img
//                     src={shapes[i]}
//                     alt=""
//                     aria-hidden="true"
//                     draggable="false"
//                     className="pointer-events-none absolute bottom-0 right-0 w-15 origin-bottom-right select-none transition-transform duration-500 group-hover:scale-110 md:w-18 lg:w-25"
//                   />
//                 </motion.div>
//               ))}
//             </div>
//           </div>
//         </section>

//         <AnimatePresence>
//           {isVideoOpen && (
//             <motion.div
//               className="fixed inset-0 z-60 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm md:p-10"
//               initial={{ opacity: 0 }}
//               animate={{ opacity: 1 }}
//               exit={{ opacity: 0 }}
//               onClick={closeVideo}
//             >
//               <motion.div
//                 className="relative w-full max-w-sm rounded-2xl bg-white p-3 md:max-w-6xl md:bg-black md:p-0"
//                 initial={{ opacity: 0, scale: 0.9 }}
//                 animate={{ opacity: 1, scale: 1 }}
//                 exit={{ opacity: 0, scale: 0.9 }}
//                 onClick={(e) => e.stopPropagation()}
//               >
//                 <button
//                   type="button"
//                   onClick={closeVideo}
//                   aria-label="Yopish"
//                   className="absolute -top-12 right-0 grid size-10 place-items-center rounded-full bg-white/90 text-ink"
//                 >
//                   <X size={22} />
//                 </button>

//                 <div className="overflow-hidden rounded-xl md:rounded-2xl">
//                   <video
//                     src={aboutVideo}
//                     controls
//                     autoPlay
//                     playsInline
//                     className="-m-1.5 block max-h-[85dvh] w-[calc(100%+12px)] max-w-none"
//                   />
//                 </div>
//               </motion.div>
//             </motion.div>
//           )}
//         </AnimatePresence>
//       </>
//     </ReactLenis>
//   );
// }



import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Play, X } from "lucide-react";
import AllData from "../data/AllData";
import CountUp from "./CountUp";
import aboutVideo from "../assets/video.mp4";
import shape1 from "../assets/shapes/shape-1.png";
import shape2 from "../assets/shapes/shape-2.png";
import shape3 from "../assets/shapes/shape-3.png";
import shape4 from "../assets/shapes/shape-4.png";
import shape5 from "../assets/shapes/shape-5.png";

const shapes = [shape1, shape2, shape3, shape4, shape5];

export default function About() {
  const [isVideoOpen, setIsVideoOpen] = useState(false);
  const closeVideo = () => setIsVideoOpen(false);

  useEffect(() => {
    if (!isVideoOpen) return;
    const onKey = (e) => e.key === "Escape" && setIsVideoOpen(false);
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [isVideoOpen]);

  return (
    <>
      <section
        id="about"
        className="scroll-mt-24 overflow-hidden bg-[#f2f2f2] px-5 py-16 md:py-20"
      >
        <h2 className="mb-10 text-center text-3xl font-bold uppercase md:text-4xl">
          Biz haqimizda
        </h2>

        <div className="mx-auto grid max-w-7xl gap-4 lg:grid-cols-2 lg:gap-6">
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7 }}
            className="relative aspect-video overflow-hidden rounded-3xl bg-black lg:aspect-auto"
          >
            <video
              src={`${aboutVideo}#t=0.1`}
              muted
              playsInline
              preload="metadata"
              className="absolute -left-1.5 -top-1.5 h-[calc(100%+12px)] w-[calc(100%+12px)] max-w-none object-cover"
            />
            <button
              type="button"
              onClick={() => setIsVideoOpen(true)}
              aria-label="Videoni ko‘rish"
              className="group absolute inset-0 grid place-items-center"
            >
              <span className="grid size-16 place-items-center rounded-full bg-black/50 text-white backdrop-blur transition group-hover:scale-110">
                <Play size={28} fill="currentColor" />
              </span>
            </button>
          </motion.div>

          <div className="grid grid-cols-2 gap-4 lg:grid-cols-6 lg:gap-6">
            {AllData.stats.map((s, i) => (
              <motion.div
                key={s.label}
                initial={{ opacity: 0, x: 60 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6, delay: i * 0.2 }}
                className={`group relative min-h-36 overflow-hidden rounded-3xl bg-white p-5 lg:min-h-44 ${
                  i < 3 ? "lg:col-span-2" : "lg:col-span-3"
                } ${i === 4 ? "col-span-2" : ""}`}
              >
                <div className="relative z-10">
                  <p className="text-gray-800">{s.label}</p>
                  <p className="mt-1 text-2xl font-medium md:text-3xl">
                    <CountUp to={s.value} suffix={s.suffix} />
                  </p>
                  {s.note && (
                    <p className="text-sm text-muted/70">{s.note}</p>
                  )}
                </div>

                <img
                  src={shapes[i]}
                  alt=""
                  aria-hidden="true"
                  draggable="false"
                  className="pointer-events-none absolute bottom-0 right-0 w-15 origin-bottom-right select-none transition-transform duration-500 group-hover:scale-110 md:w-18 lg:w-25"
                />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <AnimatePresence>
        {isVideoOpen && (
          <motion.div
            data-lenis-prevent
            className="fixed inset-0 z-60 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm md:p-10"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeVideo}
          >
            <motion.div
              className="relative w-full max-w-sm rounded-2xl bg-white p-3 md:max-w-6xl md:bg-black md:p-0"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={closeVideo}
                aria-label="Yopish"
                className="absolute -top-12 right-0 grid size-10 place-items-center rounded-full bg-white/90 text-ink"
              >
                <X size={22} />
              </button>

              <div className="overflow-hidden rounded-xl md:rounded-2xl">
                <video
                  src={aboutVideo}
                  controls
                  autoPlay
                  playsInline
                  className="-m-1.5 block max-h-[85dvh] w-[calc(100%+12px)] max-w-none"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}