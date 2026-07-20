import React from "react";
import { SectionWrapper } from "../hoc";
import { technologies } from "../constants";
import { styles } from "../styles";

const Tech = () => {
  return (
    <div>
      <p className={`${styles.sectionSubText} text-center`}>Core Competencies</p>
      <h2 className={`${styles.sectionHeadText} text-center`}>
        Finance Disciplines.
      </h2>

      <div className="mx-auto mt-14 grid max-w-5xl grid-cols-2 gap-4 md:grid-cols-4">
        {technologies.map((technology) => (
          <div
            key={technology.name}
            className="border border-white/10 bg-white/[0.04] px-5 py-6 text-center"
          >
            <img
              src={technology.icon}
              alt={technology.name}
              className="mx-auto h-10 w-10 object-contain opacity-80"
            />
            <p className="mt-4 text-sm font-semibold uppercase tracking-[0.16em] text-white">
              {technology.name}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SectionWrapper(Tech, "");
