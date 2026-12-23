
// import { useEffect, useState } from "react";
// import { AnimatePresence, motion } from "motion/react";
// import { Menu, Phone, X } from "lucide-react";
// import AllData from "../data/AllData";
// import icon from "../assets/icon.png";

// const links = [
//   { id: "about", label: "Biz haqimizda" },
//   { id: "courses", label: "Kurslar" },
//   { id: "teachers", label: "O‘qituvchilar" },
//   { id: "results", label: "Natijalar" },
//   { id: "contact", label: "Bog‘lanish" },
// ];

// export default function Navbar() {
//   const [isOpen, setIsOpen] = useState(false);
//   const [scrolled, setScrolled] = useState(false);
//   const close = () => setIsOpen(false);

//   useEffect(() => {
//     const onScroll = () => setScrolled(window.scrollY > 40);
//     onScroll();
//     window.addEventListener("scroll", onScroll, { passive: true });
//     return () => window.removeEventListener("scroll", onScroll);
//   }, []);

//   return (
//     <>
//       <header
//         className={`fixed inset-x-5 top-3 z-40 rounded-full shadow backdrop-blur-md transition-colors duration-300 xl:inset-x-32 ${
//           scrolled ? "bg-white/80 text-ink" : "bg-white/10 text-white"
//         }`}
//       >
//         <nav className="flex items-center justify-between px-8 py-5">
//           <a className="flex items-center gap-2" href="#home">
//             <img className="w-8" src={icon} alt="Logo" />
//             Evrika Education
//           </a>

//           <ul className="hidden gap-6 whitespace-nowrap xl:flex">
//             {links.map((l) => (
//               <li key={l.id}>
//                 <a
//                   href={`#${l.id}`}
//                   className="relative py-1 after:absolute after:inset-x-0 after:-bottom-0.5 after:h-0.5 after:origin-left after:scale-x-0 after:bg-current after:transition-transform after:duration-300 hover:after:scale-x-100"
//                 >
//                   {l.label}
//                 </a>
//               </li>
//             ))}
//           </ul>

//           <a
//             href={`tel:${AllData.phoneNumber}`}
//             className="hidden items-center gap-3 sm:hidden xl:flex"
//           >
//             {AllData.phoneNumber}
//             <Phone size={18} />
//           </a>

//           <button
//             className="xl:hidden"
//             onClick={() => setIsOpen(true)}
//             aria-label="Open menu"
//           >
//             <Menu size={26} />
//           </button>
//         </nav>
//       </header>

//       <AnimatePresence>
//         {isOpen && (
//           <div className="lg:hidden">
//             <motion.div
//               className="fixed inset-0 z-50 bg-black/25 backdrop-blur-md"
//               onClick={close}
//               initial={{ opacity: 0 }}
//               animate={{ opacity: 1 }}
//               exit={{ opacity: 0 }}
//             />
//             <motion.aside
//               className="fixed right-0 top-0 z-50 flex h-dvh w-3/4 max-w-75 flex-col shadow backdrop-blur-md transition-colors duration-300 bg-white/80 p-5 text-ink"
//               initial={{ x: "100%" }}
//               animate={{ x: 0 }}
//               exit={{ x: "100%" }}
//               transition={{ duration: 0.3 }}
//             >
//               <div className="mb-5 flex items-center justify-between">
//                 <a
//                   href="#home"
//                   onClick={close}
//                   className="flex items-center gap-2"
//                 >
//                   <img
//                     className="w-8"
//                     src={icon}
//                     alt="Evrika Education logotipi"
//                   />
//                   Evrika Education
//                 </a>
//                 <button
//                   className="rounded-full bg-gray-300 p-3"
//                   onClick={close}
//                   aria-label="Yopish"
//                 >
//                   <X size={25} />
//                 </button>
//               </div>

//               <ul>
//                 {links.map((l, i) => (
//                   <motion.li
//                     key={l.id}
//                     className="border-b border-line border-gray-400 font-medium"
//                     initial={{ opacity: 0, x: 20 }}
//                     animate={{ opacity: 1, x: 0 }}
//                     transition={{ delay: 0.1 + i * 0.05 }}
//                   >
//                     <a className="block py-5" href={`#${l.id}`} onClick={close}>
//                       {l.label}
//                     </a>
//                   </motion.li>
//                 ))}
//               </ul>

//               <div className="mt-15">
//                 <a
//                   href="#contact"
//                   onClick={close}
//                   className="block rounded-full py-3.5 text-center font-medium text-white bg-blue-500"
//                 >
//                   Bepul darsga yozilish
//                 </a>
//               </div>
//             </motion.aside>
//           </div>
//         )}
//       </AnimatePresence>
//     </>
//   );
// }



import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Menu, Phone, X, Sparkles } from "lucide-react";
import AllData from "../data/AllData";
import icon from "../assets/icon.png";

const links = [
  { id: "about", label: "Biz haqimizda" },
  { id: "courses", label: "Kurslar" },
  { id: "teachers", label: "O‘qituvchilar" },
  { id: "results", label: "Natijalar" },
  { id: "contact", label: "Bog‘lanish" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const close = () => setIsOpen(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed inset-x-5 top-3 z-40 rounded-full shadow backdrop-blur-md transition-colors duration-300 lg:inset-x-32 ${
          scrolled ? "bg-white/80 text-ink" : "bg-white/10 text-white"
        }`}
      >
        <nav className="flex items-center justify-between px-8 py-5">
          <a className="flex items-center gap-2 whitespace-nowrap" href="#home">
            <img className="w-8" src={icon} alt="Evrika Education logotipi" />
            Evrika Education
          </a>

          <ul className="hidden gap-6 whitespace-nowrap lg:flex">
            {links.map((l) => (
              <li key={l.id}>
                <a
                  href={`#${l.id}`}
                  className="relative py-1 after:absolute after:inset-x-0 after:-bottom-0.5 after:h-0.5 after:origin-left after:scale-x-0 after:bg-current after:transition-transform after:duration-300 hover:after:scale-x-100"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>

          <a
            href={`tel:${AllData.phoneNumber}`}
            className="hidden items-center gap-3 whitespace-nowrap xl:flex"
          >
            {AllData.phoneNumber}
            <Phone size={18} />
          </a>

          <button
            className="lg:hidden"
            onClick={() => setIsOpen(true)}
            aria-label="Menyuni ochish"
          >
            <Menu size={26} />
          </button>
        </nav>
      </header>

      <AnimatePresence>
        {isOpen && (
          <div className="lg:hidden">
            <motion.div
              className="fixed inset-0 z-50 bg-black/25 backdrop-blur-md"
              onClick={close}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            />
            <motion.aside
              className="fixed right-0 top-0 z-50 flex h-dvh w-3/4 max-w-75 flex-col bg-white/80 p-5 text-ink shadow backdrop-blur-md"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.3 }}
            >
              <div className="mb-5 flex items-center justify-between">
                <a href="#home" onClick={close} className="flex items-center gap-2">
                  <img className="w-8" src={icon} alt="Evrika Education logotipi" />
                  Evrika Education
                </a>
                <button
                  className="rounded-full bg-gray-300 p-3"
                  onClick={close}
                  aria-label="Yopish"
                >
                  <X size={25} />
                </button>
              </div>

              <ul>
                {links.map((l, i) => (
                  <motion.li
                    key={l.id}
                    className="border-b border-gray-400 font-medium"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 + i * 0.05 }}
                  >
                    <a className="block py-5" href={`#${l.id}`} onClick={close}>
                      {l.label}
                    </a>
                  </motion.li>
                ))}
              </ul>

              <div className="mt-15">
                <a
                  href="#contact"
                  onClick={close}
                  className="flex flex-row justify-center gap-2 rounded-full bg-blue-500 py-3.5 text-center font-medium text-white transition active:scale-95"
                >
                  <Sparkles/>
                  Bepul darsga yozilish
                </a>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}