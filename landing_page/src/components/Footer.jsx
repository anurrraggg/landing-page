import { motion } from "framer-motion";

export default function Footer() {
  return (
    <footer className="bg-[#1F2147] text-white pt-16 pb-8">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="max-w-7xl mx-auto px-6 grid md:grid-cols-4 gap-10"
      >
        {/* BRAND */}
        <div>
          <h3 className="text-xl font-bold mb-4">
            Raman<span className="text-orange-400">Research</span>
          </h3>
          <p className="text-sm text-white/70">
            Empowering innovation through STEM education, research,
            and next-gen technology.
          </p>
        </div>

        {/* QUICK LINKS */}
        <div>
          <h4 className="font-semibold mb-4">Quick Links</h4>
          <ul className="space-y-2 text-sm text-white/70">
            <li className="hover:text-orange-400 cursor-pointer">Programs</li>
            <li className="hover:text-orange-400 cursor-pointer">Labs</li>
            <li className="hover:text-orange-400 cursor-pointer">Events</li>
          </ul>
        </div>

        {/* EXPLORE */}
        <div>
          <h4 className="font-semibold mb-4">Explore</h4>
          <ul className="space-y-2 text-sm text-white/70">
            <li className="hover:text-orange-400 cursor-pointer">About Us</li>
            <li className="hover:text-orange-400 cursor-pointer">Careers</li>
            <li className="hover:text-orange-400 cursor-pointer">Privacy Policy</li>
          </ul>
        </div>

        {/* CONTACT */}
        <div>
          <h4 className="font-semibold mb-4">Contact</h4>
          <p className="text-sm text-white/70">info@ramanresearch.in</p>
          <p className="text-sm text-white/70 mt-2">India</p>
        </div>
      </motion.div>

      {/* COPYRIGHT */}
      <div className="text-center text-sm text-white/50 mt-10">
        © 2026 Raman Research. All rights reserved.
      </div>
    </footer>
  );
}