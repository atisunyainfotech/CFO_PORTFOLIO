import { motion } from "framer-motion";
import { styles } from "../styles";
import { SectionWrapper } from "../hoc";
import { markets } from "../constants";

const Hero = () => {
  return (
    <section className="relative min-h-screen w-full overflow-hidden bg-[#07111f]">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(191,155,87,0.22),transparent_34%),linear-gradient(135deg,rgba(7,17,31,0.94),rgba(15,23,42,0.88))]" />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-primary to-transparent" />

      <div
        className={`${styles.paddingX} relative z-10 mx-auto flex min-h-screen max-w-7xl flex-col justify-center gap-10 pt-28 pb-20 lg:flex-row lg:items-center`}
      >
        <div className="max-w-3xl">
          <p className="mb-5 text-sm font-semibold uppercase tracking-[0.28em] text-[#bf9b57]">
            Finance & Accounting Leader | Virtual CFO | Global Outsourced Accounting Partner
          </p>
          <h1 className="text-[42px] font-black leading-[1.08] text-white sm:text-[64px] lg:text-[76px]">
            Mitesh Dutt
          </h1>
          <p className="mt-6 max-w-2xl text-[18px] leading-8 text-slate-200 sm:text-[20px]">
            Seasoned Global Finance Leader with 19+ years of progressive experience
            building scalable finance organizations, strengthening governance, and
            partnering with executive leadership to accelerate sustainable growth.
          </p>

          <div className="mt-9 flex flex-wrap gap-4">
            <a
              href="#services"
              className="rounded-md bg-[#bf9b57] px-6 py-3 text-sm font-bold uppercase tracking-[0.16em] text-[#07111f] transition hover:bg-[#d7b46d]"
            >
              Explore Services
            </a>
            <a
              href="#contact"
              className="rounded-md border border-slate-500 px-6 py-3 text-sm font-bold uppercase tracking-[0.16em] text-white transition hover:border-[#bf9b57] hover:text-[#f5d58d]"
            >
              Discuss Engagement
            </a>
          </div>

          <div className="mt-10 flex flex-wrap gap-3">
            {markets.slice(0, 5).map((market) => (
              <span
                key={market}
                className="rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm text-slate-200"
              >
                {market}
              </span>
            ))}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="w-full max-w-md border border-white/10 bg-white/[0.06] p-7 shadow-2xl backdrop-blur lg:ml-auto"
        >
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-[#bf9b57]">
            Executive Scope
          </p>
          <div className="mt-8 grid grid-cols-2 gap-5">
            {[
              ["19+", "Years in finance leadership"],
              ["150", "Finance professionals led"],
              ["3", "Continents supported"],
              ["CFO", "Current group leadership"],
            ].map(([metric, label]) => (
              <div key={label} className="border-l border-[#bf9b57] pl-4">
                <p className="text-4xl font-black text-white">{metric}</p>
                <p className="mt-2 text-sm leading-5 text-slate-300">{label}</p>
              </div>
            ))}
          </div>
          <div className="mt-8 border-t border-white/10 pt-6">
            <p className="text-sm leading-7 text-slate-300">
              CFO advisory, outsourced accounting, FP&A, controllership, ERP
              transformation, M&A support, and finance operating model design for
              ambitious businesses across global markets.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default SectionWrapper(Hero, "hero");
