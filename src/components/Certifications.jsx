import React from "react";
import { motion } from "framer-motion";

import { styles } from "../styles";
import { SectionWrapper } from "../hoc";
import { fadeIn, textVariant } from "../utils/motion";
import { certifications } from "../constants";

const CertificationCard = ({ index, name, provider, description }) => {
  return (
    <motion.div variants={fadeIn("up", "spring", index * 0.5, 0.75)}>
      <div className='h-full border border-white/10 bg-[#101827] p-7 sm:w-[360px] w-full'>
        <p className='text-sm font-semibold uppercase tracking-[0.18em] text-[#bf9b57]'>
          {provider}
        </p>
        <h3 className='mt-4 text-white font-bold text-[22px]'>{name}</h3>
        <p className='mt-4 text-secondary text-[14px] leading-6'>{description}</p>
      </div>
    </motion.div>
  );
};

const Certifications = () => {
  return (
    <>
      <motion.div variants={textVariant()}>
        <p className={styles.sectionSubText}>Credentials & Governance</p>
        <h2 className={styles.sectionHeadText}>Built for Financial Discipline.</h2>
      </motion.div>

      <div className='w-full flex'>
        <motion.p
          variants={fadeIn("", "", 0.1, 1)}
          className='mt-3 text-secondary text-[17px] max-w-3xl leading-[30px]'
        >
          Experience across global reporting frameworks, multi-entity finance
          operations, audit-ready controls, finance transformation, and executive
          reporting for organizations that require precision, consistency, and
          accountability.
        </motion.p>
      </div>

      <div className='mt-20 flex flex-wrap gap-7'>
        {certifications.map((cert, index) => (
          <CertificationCard key={`cert-${index}`} index={index} {...cert} />
        ))}
      </div>
    </>
  );
};

export default SectionWrapper(Certifications, "certifications");
