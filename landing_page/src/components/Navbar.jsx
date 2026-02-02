import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import logo from "../assets/Ramanresearch.jpeg";

const links = [
  { name: "Home", id: "home" },
  { name: "Programs", id: "programs" },
  { name: "Labs", id: "labs" },
  { name: "Events", id: "events" },
  { name: "About", id: "about" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");
  const [scrolled, setScrolled] = useState(false);

  /* ================= SCROLL HANDLER ================= */
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);

      links.forEach((link) => {
        const section = document.getElementById(link.id);
        if (!section) return;

        const rect = section.getBoundingClientRect();
        if (rect.top <= 120 && rect.bottom >= 120) {
          setActive(link.id);
        }
      });
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id) => {
    setOpen(false);
    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth",
    });
  };

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
      className={`fixed top-0 left-0 w-full z-50 backdrop-blur-md transition-all ${
        scrolled
          ? "bg-[#5865F2]/95 shadow-lg py-2"
          : "bg-[#5865F2]/90 py-4"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between text-white">

        {/* LOGO */}
        <img
          src={logo}
          alt="Raman Research"
          className="h-10 cursor-pointer"
          onClick={() => scrollToSection("home")}
        />

        {/* DESKTOP LINKS */}
        <ul className="hidden md:flex gap-8 text-sm font-medium">
          {links.map((link) => (
            <li
              key={link.id}
              onClick={() => scrollToSection(link.id)}
              className={`cursor-pointer relative ${
                active === link.id
                  ? "text-orange-400"
                  : "hover:text-orange-400"
              }`}
            >
              {link.name}
              {active === link.id && (
                <motion.span
                  layoutId="underline"
                  className="absolute left-0 -bottom-1 w-full h-[2px] bg-orange-400"
                />
              )}
            </li>
          ))}
        </ul>

        {/* CTA */}
        <div className="hidden md:block">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-orange-500 hover:bg-orange-600 px-5 py-2 rounded-lg text-sm font-semibold"
          >
            Enquire Now →
          </motion.button>
        </div>

        {/* MOBILE MENU BUTTON */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden text-2xl"
        >
          ☰
        </button>
      </div>

      {/* ================= MOBILE MENU ================= */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="md:hidden bg-[#5865F2] px-6 pb-6 text-white"
          >
            <ul className="flex flex-col gap-4 text-sm pt-4">
              {links.map((link) => (
                <li
                  key={link.id}
                  onClick={() => scrollToSection(link.id)}
                  className={`cursor-pointer ${
                    active === link.id
                      ? "text-orange-400"
                      : "hover:text-orange-400"
                  }`}
                >
                  {link.name}
                </li>
              ))}

              <motion.button
                whileTap={{ scale: 0.95 }}
                className="mt-4 bg-orange-500 px-4 py-2 rounded-lg"
              >
                Enquire Now →
              </motion.button>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}