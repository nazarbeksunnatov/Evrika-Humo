import icon from "..//assets/ikon.png";
import { Phone } from "lucide-react";
import AllData from "../data/AllData";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";

const links = [
  { id: "about", label: "Biz haqimizda" },
  { id: "courses", label: "Kurslar" },
  { id: "teachers", label: "O‘qituvchilar" },
  { id: "results", label: "Natijalar" },
  { id: "contact", label: "Bog'lanish" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const close = () => setIsOpen(false);

  return (
    <>
      <header className="fixed inset-x-5 lg:inset-x-33 top-3 z-40 rounded-full bg-white/70 backdrop-blur-md shadow">
        <nav className="flex py-5 items-center justify-between px-8">
          <a className="flex items-center gap-2" href="#home">
            <img className="w-8 " src={icon} alt="icon" />
            Evrika Education
          </a>

          <ul className="hidden gap-6 lg:flex">
            {links.map((l) => (
              <li key={l.id}>
                <a href={`#${l.id}`}>{l.label}</a>
              </li>
            ))}
          </ul>

          <div className="lg:flex items center gap-5 hidden">
            <a href="">+998 50 773 72 02</a>

            <a href={`tel: ${AllData.phoneNumber}`}>
              <Phone size={20} />
            </a>
          </div>

          <button
            className="text-2xl lg:hidden"
            onClick={() => setIsOpen(true)}
            aria-label="Open Menu"
          >
            ☰
          </button>
        </nav>
      </header>

      <AnimatePresence>
        {isOpen && (
          <div className="lg:hidden">
            <motion.div
              className="fixed inset-0 z-50 bg-black/40 backdrop-blur-md"
              onClick={close}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            />
            <motion.aside
              className="fixed  right-0 top-0 z-50 h-dvh w-3/4 max-w-75 bg-white p-5"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.3 }}
            >
              <div className="flex justify-between items-center mb-5">
                <a href="#" className="flex items-center gap-2">
                  <img className="w-8 " src={icon} alt="ikonka" />
                  Evrika Education
                </a>
                <button
                  className="ml-auto block text-2xl bg-gray-100 rounded-full px-2.5 py-1"
                  onClick={close}
                  aria-label="Yopish"
                >
                  ✕
                </button>
              </div>
              <ul>
                {links.map((l) => (
                  <li
                    key={l.id}
                    className="border-b border-gray-100 font-medium "
                  >
                    <a className="block py-5" href={`#${l.id}`} onClick={close}>
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </motion.aside>
            <button>korish</button>
          </div>
        )}
      </AnimatePresence>

    </>
  );
}
