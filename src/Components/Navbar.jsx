import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";

const links = [
  { id: "about", label: "Biz Haqimizda" },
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
          <a href="#home" className="font-bold">
            Markaz
          </a>

          <ul className="hidden gap-6 lg:flex">
            {links.map((l) => (
              <li key={l.id}>
                <a href={`#${l.id}`}>{l.label}</a>
              </li>
            ))}
          </ul>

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
              className="fixed inset-0 z-50 bg-black/50"
              onClick={close}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            />
            <motion.aside
              className="fixed right-0 top-0 z-50 h-dvh w-3/4 max-w-xs bg-white p-5"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.3 }}
            >
              <button
                className="ml-auto block text-2xl"
                onClick={close}
                aria-label="Yopish"
              >
                ✕
              </button>
              <ul>
                {links.map((l) => (
                  <li key={l.id} className="font-bold">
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
