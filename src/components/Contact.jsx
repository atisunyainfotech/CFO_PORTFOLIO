import React, { useRef, useState } from "react";
import { motion } from "framer-motion";
import { styles } from "../styles";
import { EarthCanvas } from "./canvas";
import { SectionWrapper } from "../hoc";
import { slideIn } from "../utils/motion";
import { contactEmail } from "../constants";
import {
  FaEnvelope,
  FaLinkedin,
  FaPhoneAlt,
  FaRegCommentDots,
  FaUser,
} from "react-icons/fa";

const Contact = () => {
  const formRef = useRef();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    businessEmail: "",
    requirement: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    const subject = encodeURIComponent(
      `New Outsourced Finance Inquiry - ${formData.fullName}`
    );
    const body = encodeURIComponent(
      [
        "New website inquiry received",
        "",
        "CTA clicked: Contact section form",
        `Full Name: ${formData.fullName}`,
        `Contact Number: ${formData.phone}`,
        `Business Email: ${formData.businessEmail}`,
        "",
        "Project Requirement:",
        formData.requirement,
      ].join("\n")
    );
    window.location.href = `mailto:${contactEmail}?subject=${subject}&body=${body}`;
    setLoading(false);
  };

  return (
    <div className="xl:mt-12 flex xl:flex-row flex-col-reverse gap-10 overflow-hidden">
      <motion.div
        variants={slideIn("left", "tween", 0.2, 1)}
        className="flex-[0.75] border border-white/10 bg-[#101827] p-8"
      >
        <p className={`${styles.sectionSubText} text-[#bf9b57]`}>
          Strategic Finance Engagements
        </p>
        <h3 className={styles.sectionHeadText}>Contact</h3>
        <p className="mt-4 text-secondary leading-7">
          Discuss Virtual CFO, outsourced accounting, controllership, FP&A,
          finance transformation, M&A support, or global finance operations.
        </p>

        <form
          ref={formRef}
          onSubmit={handleSubmit}
          className="mt-10 flex flex-col gap-7"
        >
          <label className="flex flex-col">
            <span className="text-white font-medium mb-3">Full Name</span>
            <div className="flex items-center gap-3 border border-white/10 bg-[#07111f] px-5 py-4 transition focus-within:border-[#bf9b57]">
              <FaUser className="shrink-0 text-[#bf9b57]" />
              <input
                type="text"
                name="fullName"
                value={formData.fullName}
                onChange={handleChange}
                placeholder="Full Name"
                className="w-full bg-transparent placeholder:text-secondary text-white outline-none font-medium"
                required
              />
            </div>
          </label>
          <label className="flex flex-col">
            <span className="text-white font-medium mb-3">Contact Number</span>
            <div className="flex items-center gap-3 border border-white/10 bg-[#07111f] px-5 py-4 transition focus-within:border-[#bf9b57]">
              <FaPhoneAlt className="shrink-0 text-[#bf9b57]" />
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="Contact Number"
                className="w-full bg-transparent placeholder:text-secondary text-white outline-none font-medium"
                required
              />
            </div>
          </label>
          <label className="flex flex-col">
            <span className="text-white font-medium mb-3">Business Email</span>
            <div className="flex items-center gap-3 border border-white/10 bg-[#07111f] px-5 py-4 transition focus-within:border-[#bf9b57]">
              <FaEnvelope className="shrink-0 text-[#bf9b57]" />
              <input
                type="email"
                name="businessEmail"
                value={formData.businessEmail}
                onChange={handleChange}
                placeholder="Business Email"
                className="w-full bg-transparent placeholder:text-secondary text-white outline-none font-medium"
                required
              />
            </div>
          </label>
          <label className="flex flex-col">
            <span className="text-white font-medium mb-3">
              Project Requirement
            </span>
            <div className="flex items-start gap-3 border border-white/10 bg-[#07111f] px-5 py-4 transition focus-within:border-[#bf9b57]">
              <FaRegCommentDots className="mt-1 shrink-0 text-[#bf9b57]" />
              <textarea
                rows={7}
                name="requirement"
                value={formData.requirement}
                onChange={handleChange}
                placeholder="Share your finance, accounting, or transformation requirement"
                className="w-full resize-none bg-transparent placeholder:text-secondary text-white outline-none font-medium"
                required
              />
            </div>
          </label>
          <button
            type="submit"
            className="w-fit bg-[#bf9b57] px-8 py-3 text-sm font-bold uppercase tracking-[0.16em] text-[#07111f] transition hover:bg-[#d7b46d]"
            disabled={loading}
          >
            {loading ? "Preparing..." : "Send Inquiry"}
          </button>
        </form>

        <div className="mt-8 border border-[#bf9b57]/25 bg-[#bf9b57]/10 p-5">
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#bf9b57]">
            Direct Contact
          </p>
          <a
            href={`mailto:${contactEmail}`}
            className="mt-2 block break-all text-base font-semibold text-white transition hover:text-[#f5d58d]"
          >
            {contactEmail}
          </a>
        </div>

        <div className="mt-5 flex gap-4">
          <a
            href={`mailto:${contactEmail}`}
            aria-label="Email"
            className="border border-white/10 bg-white/[0.04] p-4 text-white transition hover:border-[#bf9b57]"
          >
            <FaEnvelope className="text-xl" />
          </a>
          <a
            href="https://www.linkedin.com/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="border border-white/10 bg-white/[0.04] p-4 text-white transition hover:border-[#bf9b57]"
          >
            <FaLinkedin className="text-xl" />
          </a>
        </div>
      </motion.div>

      <motion.div
        variants={slideIn("right", "tween", 0.2, 1)}
        className="xl:flex-1 xl:h-auto md:h-[550px] h-[350px] w-full"
      >
        <div className="w-full h-full">
          <EarthCanvas />
        </div>
      </motion.div>
    </div>
  );
};

export default SectionWrapper(Contact, "contact");
