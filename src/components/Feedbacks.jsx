import React from "react";
import { motion } from "framer-motion";

import { styles } from "../styles";
import { SectionWrapper } from "../hoc";
import { fadeIn, textVariant } from "../utils/motion";
import { testimonials } from "../constants";

const Feedbacks = () => {
  return (
    <div className="mt-12 border border-white/10 bg-[#0b1424]">
      <div className={`${styles.padding}`}>
        <motion.div variants={textVariant()}>
          <p className={styles.sectionSubText}>Value Proposition</p>
          <h2 className={styles.sectionHeadText}>Finance as a Growth Partner.</h2>
        </motion.div>

        <motion.p
          variants={fadeIn("", "", 0.1, 1)}
          className="mt-5 max-w-5xl text-[17px] leading-[30px] text-secondary"
        >
          The mission is to help organizations build world-class finance functions
          that deliver accurate financial information, operational excellence,
          stronger governance, enhanced profitability, and sustainable long-term
          growth.
        </motion.p>

        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {testimonials.map((item, index) => (
            <motion.div
              key={item.label}
              variants={fadeIn("up", "spring", index * 0.2, 0.75)}
              className="border-l border-[#bf9b57] bg-white/[0.04] p-7"
            >
              <p className="text-5xl font-black text-white">{item.metric}</p>
              <p className="mt-4 text-sm uppercase tracking-[0.16em] text-slate-300">
                {item.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SectionWrapper(Feedbacks, "");
