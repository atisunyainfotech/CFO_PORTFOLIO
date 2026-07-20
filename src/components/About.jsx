import React from "react";
import Tilt from 'react-parallax-tilt';
import { motion } from "framer-motion";

import { styles } from "../styles";
import { services } from "../constants";
import { SectionWrapper } from "../hoc";
import { fadeIn, textVariant } from "../utils/motion";

const ServiceCard = ({ index, title, icon, summary }) => (
  <Tilt className='xs:w-[260px] w-full'>
    <motion.div
      variants={fadeIn("right", "spring", index * 0.5, 0.75)}
      className='w-full border border-white/10 bg-white/[0.04] p-[1px] shadow-card'
    >
      <div
        options={{
          max: 45,
          scale: 1,
          speed: 450,
        }}
        className='min-h-[290px] bg-[#101827] px-7 py-7 flex flex-col'
      >
        <img
          src={icon}
          alt={title}
          className='w-14 h-14 object-contain'
        />

        <h3 className='mt-7 text-white text-[20px] font-bold'>
          {title}
        </h3>
        <p className='mt-4 text-secondary text-[14px] leading-6'>{summary}</p>
      </div>
    </motion.div>
  </Tilt>
);

const About = () => {
  return (
    <>
      <motion.div variants={textVariant()}>
        <p className={styles.sectionSubText}>Executive Profile</p>
        <h2 className={styles.sectionHeadText}>CFO Leadership Built for Scale.</h2>
      </motion.div>

      <motion.p
        variants={fadeIn("", "", 0.1, 1)}
        className='mt-5 text-secondary text-[17px] max-w-5xl leading-[30px]'
      >
        Mitesh Dutt is a seasoned Global Finance Leader with deep experience across
        multinational organizations, GCCs, shared service centers, manufacturing,
        staffing, and export industries. His leadership spans FP&A, budgeting,
        forecasting, controllership, global accounting operations, financial reporting,
        group consolidation, treasury, working capital optimization, internal controls,
        audit management, taxation, compliance, ERP implementation, finance
        transformation, M&A support, and strategic business partnering.
      </motion.p>
      <motion.p
        variants={fadeIn("", "", 0.2, 1)}
        className='mt-5 text-secondary text-[17px] max-w-5xl leading-[30px]'
      >
        Alongside executive finance leadership, he is building a Global Outsourced
        Finance & Accounting Practice that serves as an extension of client finance
        teams for startups, SMEs, CPA firms, accounting firms, private equity-backed
        businesses, and multinational companies.
      </motion.p>

      <div className='mt-20 flex flex-wrap gap-10'>
        {services.map((service, index) => (
          <ServiceCard key={service.title} index={index} {...service} />
        ))}
      </div>
    </>
  );
};

export default SectionWrapper(About, "about");
