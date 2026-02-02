import { motion } from "framer-motion";
import { useEffect } from "react";
import { useMotionValue, useTransform, animate } from "framer-motion";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

/* ================= ANIMATION VARIANTS ================= */
const fadeUp = {
  hidden: { opacity: 0, y: 60 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

const fadeLeft = {
  hidden: { opacity: 0, x: -60 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.6 } },
};

const fadeRight = {
  hidden: { opacity: 0, x: 60 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.6 } },
};

const stagger = {
  visible: { transition: { staggerChildren: 0.15 } },
};

/* ================= COUNT UP ================= */
function CountUp({ value }) {
  const count = useMotionValue(0);
  const rounded = useTransform(count, (latest) => Math.round(latest));

  useEffect(() => {
    const controls = animate(count, value, {
      duration: 1.8,
      ease: "easeOut",
    });
    return controls.stop;
  }, [value]);

  return <motion.span>{rounded}</motion.span>;
}

/* ================= HOME PAGE ================= */
export default function Home() {
  return (
    <>
      <Navbar />

      <div className="overflow-hidden">

        {/* ================= HERO ================= */}
        <section
          id="home"
          className="bg-gradient-to-br from-[#5865F2] to-[#6D7CFF] text-white pt-28 pb-24"
        >
          <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
            <motion.div variants={fadeLeft} initial="hidden" animate="visible">
              <h1 className="text-4xl md:text-5xl font-bold leading-tight">
                Unleash Innovation with <br /> Research & Technology
              </h1>

              <p className="mt-6 text-lg text-white/90 max-w-xl">
                Raman Research empowers students through hands-on STEM education,
                research programs, and innovation-driven learning.
              </p>

              <div className="mt-8 flex gap-4">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  className="bg-orange-500 hover:shadow-[0_0_20px_rgba(249,115,22,0.6)] transition px-6 py-3 rounded-lg font-semibold"
                >
                  Take A Tour →
                </motion.button>

                <button className="border border-white/60 px-6 py-3 rounded-lg hover:bg-white/10 transition">
                  Explore Programs →
                </button>
              </div>
            </motion.div>

            <motion.div variants={fadeRight} initial="hidden" animate="visible">
              <div className="w-[380px] h-[380px] rounded-full border-[14px] border-orange-400 overflow-hidden mx-auto">
                <img
                  src="/students.jpg"
                  alt="Students"
                  className="w-full h-full object-cover"
                />
              </div>
            </motion.div>
          </div>
        </section>

        {/* ================= MISSION & VISION ================= */}
        <section className="bg-white py-24">
          <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-12">
            <motion.div variants={fadeLeft} initial="hidden" whileInView="visible" viewport={{ once: true }}>
              <h2 className="text-3xl font-bold mb-6">Our Mission & Vision</h2>
              <p className="text-gray-600 mb-4">
                Our mission is to nurture curiosity, research thinking, and
                innovation in students through structured programs and
                experiential learning.
              </p>
              <p className="text-gray-600">
                We envision a future where students actively practice science
                and research, not just study it.
              </p>
            </motion.div>

            <motion.div variants={fadeRight} initial="hidden" whileInView="visible" viewport={{ once: true }}>
              <div className="bg-[#F6F8FF] p-8 rounded-2xl shadow-md">
                <ul className="space-y-3 text-gray-600">
                  <li>• Research-based STEM education</li>
                  <li>• Innovation & problem-solving mindset</li>
                  <li>• Early exposure to scientific thinking</li>
                  <li>• Academia & industry alignment</li>
                </ul>
              </div>
            </motion.div>
          </div>
        </section>

        {/* ================= PROGRAMS ================= */}
        <section id="programs" className="py-20 bg-[#F6F8FF]">
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="max-w-7xl mx-auto px-6 grid md:grid-cols-4 gap-8"
          >
            {[
              "STEM & Research Lab",
              "National Science Olympiad",
              "Live Online Courses",
              "Innovation Camps",
            ].map((title, i) => (
              <motion.div
                key={i}
                variants={fadeUp}
                whileHover={{ y: -8 }}
                className="bg-white rounded-2xl p-8 shadow-md hover:shadow-[0_10px_30px_rgba(0,0,0,0.15)] transition"
              >
                <h3 className="text-xl font-semibold mb-4">{title}</h3>
                <p className="text-gray-500 text-sm">
                  Designed to build real-world skills and research exposure.
                </p>
              </motion.div>
            ))}
          </motion.div>
        </section>

        {/* ================= DOMAINS ================= */}
        <section className="bg-white py-24">
          <div className="max-w-7xl mx-auto px-6">
            <motion.h2 variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}
              className="text-3xl font-bold text-center mb-14">
              Domains We Specialize In
            </motion.h2>

            <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true }}
              className="grid md:grid-cols-4 gap-8">
              {[
                "Astronomy & Space Science",
                "Robotics & Automation",
                "Artificial Intelligence",
                "Coding & Computational Thinking",
                "Mathematics & Logic",
                "Research Methodologies",
                "Design Thinking",
                "STEM Olympiads",
              ].map((d, i) => (
                <motion.div key={i} variants={fadeUp} className="border p-6 rounded-xl hover:shadow-xl transition">
                  {d}
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* ================= STATS ================= */}
        <section className="bg-[#F6F8FF] py-20">
          <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true }}
            className="max-w-6xl mx-auto px-6 grid md:grid-cols-4 gap-10 text-center">
            {[
              { value: 100, label: "Schools" },
              { value: 10000, label: "Students Impacted" },
              { value: 20, label: "Research Labs" },
              { value: 8, label: "Years Experience" },
            ].map((item, i) => (
              <motion.div key={i} variants={fadeUp}>
                <h3 className="text-4xl font-bold text-indigo-600">
                  <CountUp value={item.value} />+
                </h3>
                <p className="text-gray-600">{item.label}</p>
              </motion.div>
            ))}
          </motion.div>
        </section>

        {/* ================= WHO IS THIS FOR ================= */}
        <section className="bg-white py-24">
          <div className="max-w-7xl mx-auto px-6">
            <motion.h2 variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}
              className="text-3xl font-bold text-center mb-14">
              Who Can Benefit From Raman Research?
            </motion.h2>

            <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true }}
              className="grid md:grid-cols-3 gap-8">
              {[
                { title: "School Students", desc: "Build curiosity and strong STEM foundations." },
                { title: "College Students", desc: "Gain research exposure and career-ready skills." },
                { title: "Institutions", desc: "Partner for labs, workshops & innovation programs." },
              ].map((item, i) => (
                <motion.div key={i} variants={fadeUp} className="border p-8 rounded-2xl hover:shadow-xl transition">
                  <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
                  <p className="text-gray-600 text-sm">{item.desc}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* ================= FAQ ================= */}
        <section className="bg-[#F6F8FF] py-20">
          <div className="max-w-5xl mx-auto px-6">
            <motion.h2 variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}
              className="text-3xl font-bold text-center mb-12">
              Frequently Asked Questions
            </motion.h2>

            <div className="space-y-6">
              {[
                {
                  q: "Who can join Raman Research programs?",
                  a: "School students, college students, educators, and institutions.",
                },
                {
                  q: "Are programs online or offline?",
                  a: "We offer online, hybrid, and lab-based programs.",
                },
                {
                  q: "Do participants receive certificates?",
                  a: "Yes, certified programs include official recognition.",
                },
              ].map((item, i) => (
                <motion.div key={i} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}
                  className="bg-white p-6 rounded-xl border hover:shadow-md transition">
                  <h4 className="font-semibold mb-2">{item.q}</h4>
                  <p className="text-gray-600 text-sm">{item.a}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* ================= TESTIMONIALS (UNCHANGED) ================= */}
        <section className="bg-white py-20">
          <div className="max-w-6xl mx-auto px-6 text-center">
            <motion.h2 variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}
              className="text-3xl font-bold mb-12">
              What People Say
            </motion.h2>

            <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true }}
              className="grid md:grid-cols-3 gap-8">
              {[
                "Amazing exposure to real research!",
                "My child gained confidence & skills.",
                "Best STEM programs we’ve seen.",
              ].map((text, i) => (
                <motion.div key={i} variants={fadeUp} className="p-8 border rounded-2xl shadow-sm">
                  <p className="text-gray-600 italic">“{text}”</p>
                  <p className="mt-4 font-semibold">— Parent / Student</p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* ================= CTA ================= */}
        <section className="bg-[#5865F2] py-20 text-white">
          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}
            className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between">
            <h2 className="text-3xl font-bold">
              Get Certified with Raman Research
            </h2>
            <motion.button
              whileHover={{ scale: 1.05 }}
              className="bg-orange-500 hover:shadow-[0_0_20px_rgba(249,115,22,0.6)] transition px-6 py-3 rounded-lg">
              Get Started →
            </motion.button>
          </motion.div>
        </section>

      </div>

      <Footer />
    </>
  );
}