import { useState } from "react";
import {
  FaEnvelope,
  FaPhoneAlt,
  FaRegCommentDots,
  FaTimes,
  FaUser,
} from "react-icons/fa";

const services = [
  "Outsourced Accounting & Bookkeeping",
  "Financial Reporting & Consolidation",
  "FP&A, Budgeting & Forecasting",
  "Accounts Payable & Accounts Receivable Management",
  "Payroll Support & Revenue Recognition",
  "Controller & Virtual CFO Services",
  "Financial Process Outsourcing (FPO)",
  "ERP Implementation & Finance Transformation",
  "Internal Controls & SOP Development",
  "Audit, Tax & Compliance Support",
  "M&A Financial Due Diligence & Integration Support",
  "Shared Services & Global Capability Center (GCC) Finance Operations",
];

const expertise = [
  "Financial Planning & Analysis (FP&A)",
  "Budgeting & Forecasting",
  "Controllership",
  "Global Accounting Operations",
  "Financial Reporting",
  "Group Consolidation",
  "Revenue Recognition",
  "Treasury",
  "Working Capital Optimization",
  "Internal Controls",
  "Audit Management",
  "Taxation & Compliance",
  "ERP Implementation",
  "Finance Transformation",
  "Shared Services",
  "Mergers & Acquisitions (M&A)",
  "Financial Due Diligence",
  "Strategic Business Partnering",
];

const processes = [
  "Record-to-Report (R2R)",
  "Procure-to-Pay (P2P)",
  "Order-to-Cash (O2C)",
  "Payroll",
  "Fixed Assets",
  "Intercompany Accounting",
  "Statutory Reporting",
  "Multi-entity Consolidations",
  "IFRS",
  "US GAAP",
  "Ind AS",
];

const markets = [
  "United States",
  "Canada",
  "United Kingdom",
  "Australia",
  "Middle East",
  "North America",
  "Europe",
  "APAC",
];

const contactEmail = "Outsourcing.bookkeepermitesh@gmail.com";

const initialInquiry = {
  fullName: "",
  phone: "",
  businessEmail: "",
  requirement: "",
};

const InquiryModal = ({ open, source, onClose }) => {
  const [formData, setFormData] = useState(initialInquiry);
  const [isSending, setIsSending] = useState(false);

  if (!open) return null;

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setIsSending(true);

    const subject = encodeURIComponent(
      `New Outsourced Finance Inquiry - ${formData.fullName}`
    );
    const body = encodeURIComponent(
      [
        "New website inquiry received",
        "",
        `CTA clicked: ${source || "Website inquiry form"}`,
        `Full Name: ${formData.fullName}`,
        `Contact Number: ${formData.phone}`,
        `Business Email: ${formData.businessEmail}`,
        "",
        "Project Requirement:",
        formData.requirement,
        "",
        `Submitted From: ${window.location.href}`,
        `Submitted At: ${new Date().toLocaleString()}`,
      ].join("\n")
    );

    window.location.href = `mailto:${contactEmail}?subject=${subject}&body=${body}`;
    setFormData(initialInquiry);
    setIsSending(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#071a23]/82 px-4 py-8 backdrop-blur-md">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_12%,rgba(212,175,55,0.18),transparent_30%),radial-gradient(circle_at_84%_82%,rgba(45,212,191,0.15),transparent_28%)]" />
      <div className="relative max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-lg border border-[#d4af37]/45 bg-[#fbfaf5] p-6 shadow-[0_40px_140px_rgba(0,0,0,0.48)] sm:p-10">
        <button
          type="button"
          onClick={onClose}
          className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full border border-[#d7c6a5] bg-white text-xl font-black text-[#0b1f2a] transition hover:border-[#007a70] hover:text-[#007a70]"
          aria-label="Close inquiry form"
        >
          <FaTimes className="text-sm" />
        </button>

        <div className="mx-auto max-w-xl text-center">
          <p className="text-xs font-black uppercase tracking-[0.32em] text-[#007a70]">
            Contact Us
          </p>
          <h2 className="mt-3 text-3xl font-black leading-tight text-[#062b49] sm:text-4xl">
            Let's Discuss Your Project
          </h2>
          <p className="mt-4 text-base leading-7 text-[#51646b]">
            Share your business requirements and get guidance for outsourced
            accounting, Virtual CFO, reporting, and finance transformation.
          </p>
          <span className="mx-auto mt-6 block h-0.5 w-24 bg-[#d4af37]" />
        </div>

        <form onSubmit={handleSubmit} className="mx-auto mt-9 max-w-xl space-y-5">
          <label className="block">
            <span className="sr-only">Full Name</span>
            <div className="flex items-center gap-3 rounded-md border border-[#c8cdd0] bg-white px-4 py-3.5 shadow-[0_10px_28px_rgba(11,31,42,0.05)] transition focus-within:border-[#007a70] focus-within:shadow-[0_14px_34px_rgba(0,122,112,0.12)]">
              <FaUser className="shrink-0 text-lg text-[#007a70]" />
              <input
                type="text"
                name="fullName"
                value={formData.fullName}
                onChange={handleChange}
                placeholder="Full Name"
                className="w-full bg-transparent text-base font-semibold text-[#0b1f2a] outline-none placeholder:text-[#8a9aae]"
                required
              />
            </div>
          </label>

          <label className="block">
            <span className="sr-only">Contact Number</span>
            <div className="flex items-center gap-3 rounded-md border border-[#c8cdd0] bg-white px-4 py-3.5 shadow-[0_10px_28px_rgba(11,31,42,0.05)] transition focus-within:border-[#007a70] focus-within:shadow-[0_14px_34px_rgba(0,122,112,0.12)]">
              <FaPhoneAlt className="shrink-0 text-lg text-[#007a70]" />
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="Contact Number"
                className="w-full bg-transparent text-base font-semibold text-[#0b1f2a] outline-none placeholder:text-[#8a9aae]"
                required
              />
            </div>
          </label>

          <label className="block">
            <span className="sr-only">Business Email</span>
            <div className="flex items-center gap-3 rounded-md border border-[#c8cdd0] bg-white px-4 py-3.5 shadow-[0_10px_28px_rgba(11,31,42,0.05)] transition focus-within:border-[#007a70] focus-within:shadow-[0_14px_34px_rgba(0,122,112,0.12)]">
              <FaEnvelope className="shrink-0 text-lg text-[#007a70]" />
              <input
                type="email"
                name="businessEmail"
                value={formData.businessEmail}
                onChange={handleChange}
                placeholder="Business Email"
                className="w-full bg-transparent text-base font-semibold text-[#0b1f2a] outline-none placeholder:text-[#8a9aae]"
                required
              />
            </div>
          </label>

          <label className="block">
            <span className="sr-only">Project Requirement</span>
            <div className="flex items-start gap-3 rounded-md border border-[#c8cdd0] bg-white px-4 py-3.5 shadow-[0_10px_28px_rgba(11,31,42,0.05)] transition focus-within:border-[#007a70] focus-within:shadow-[0_14px_34px_rgba(0,122,112,0.12)]">
              <FaRegCommentDots className="mt-1 shrink-0 text-lg text-[#007a70]" />
              <textarea
                rows={5}
                name="requirement"
                value={formData.requirement}
                onChange={handleChange}
                placeholder="Project Requirement"
                className="w-full resize-none bg-transparent text-base font-semibold leading-7 text-[#0b1f2a] outline-none placeholder:text-[#8a9aae]"
                required
              />
            </div>
          </label>

          <button
            type="submit"
            disabled={isSending}
            className="w-full rounded-md bg-[#007a70] px-7 py-4 text-sm font-black uppercase tracking-[0.2em] text-white shadow-[0_18px_45px_rgba(0,122,112,0.24)] transition duration-300 hover:-translate-y-1 hover:bg-[#005f59] hover:shadow-[0_24px_60px_rgba(0,122,112,0.34)] disabled:cursor-not-allowed disabled:opacity-70"
          >
            {isSending ? "Preparing Email..." : "Send Inquiry"}
          </button>
        </form>
      </div>
    </div>
  );
};

const App = () => {
  const [inquirySource, setInquirySource] = useState("");
  const [isInquiryOpen, setIsInquiryOpen] = useState(false);

  const openInquiry = (source) => {
    setInquirySource(source);
    setIsInquiryOpen(true);
  };

  return (
    <main className="min-h-screen bg-[#f8f5ee] text-[#0b1f2a]">
      <header className="sticky top-0 z-30 border-b border-[#d9caa7] bg-[#f8f5ee]/92 shadow-[0_10px_30px_rgba(11,31,42,0.06)] backdrop-blur">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <a href="#home" className="group text-sm font-black uppercase tracking-[0.28em] text-[#0b1f2a]">
            Mitesh Dutt
            <span className="mt-1 block h-px w-0 bg-[#007a70] transition-all duration-300 group-hover:w-full" />
          </a>
          <div className="hidden items-center gap-8 text-xs font-bold uppercase tracking-[0.18em] text-[#53636a] md:flex">
            <a href="#profile" className="transition hover:text-[#007a70]">Profile</a>
            <a href="#expertise" className="transition hover:text-[#007a70]">Expertise</a>
            <a href="#services" className="transition hover:text-[#007a70]">Services</a>
            <a href="#contact" className="transition hover:text-[#007a70]">Contact</a>
          </div>
        </nav>
      </header>

      <section id="home" className="relative overflow-hidden bg-[#071a23] text-white">
        <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(7,26,35,0.98),rgba(5,45,49,0.92)_58%,rgba(11,31,42,0.98)),radial-gradient(circle_at_82%_18%,rgba(212,175,55,0.32),transparent_30%)]" />
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#d4af37] to-transparent" />
        <div className="relative mx-auto grid min-h-[88vh] max-w-7xl items-center gap-12 px-6 py-24 lg:grid-cols-[1.2fr_0.8fr]">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.32em] text-[#d4af37]">
              Finance & Accounting Leader | Virtual CFO | Global Outsourced Accounting Partner
            </p>
            <h1 className="mt-7 max-w-4xl text-[44px] font-black leading-[1.04] sm:text-[68px] lg:text-[82px]">
              Mitesh Dutt
            </h1>
            <p className="mt-8 max-w-3xl text-lg leading-8 text-[#dce8e6] sm:text-xl">
              A seasoned Global Finance Leader with 19+ years of progressive experience leading finance functions across multinational organizations, Global Capability Centers (GCCs), Shared Service Centers, manufacturing, staffing, and export industries.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <a href="#services" className="rounded-md bg-[#d4af37] px-7 py-4 text-sm font-black uppercase tracking-[0.18em] text-[#071a23] shadow-[0_18px_45px_rgba(212,175,55,0.25)] transition duration-300 hover:-translate-y-1 hover:bg-[#f0cf61] hover:shadow-[0_24px_60px_rgba(212,175,55,0.34)]">
                View Services
              </a>
              <button type="button" onClick={() => openInquiry("Start Conversation")} className="rounded-md border border-white/30 px-7 py-4 text-sm font-black uppercase tracking-[0.18em] text-white transition duration-300 hover:-translate-y-1 hover:border-[#2dd4bf] hover:bg-white/[0.06] hover:text-[#2dd4bf]">
                Start Conversation
              </button>
            </div>
            <a href={`mailto:${contactEmail}`} className="mt-7 inline-flex max-w-full items-center gap-3 rounded-md border border-[#d4af37]/35 bg-white/[0.07] px-5 py-3 text-sm font-bold text-[#f7ead0] shadow-[0_18px_50px_rgba(0,0,0,0.18)] backdrop-blur transition duration-300 hover:-translate-y-0.5 hover:border-[#d4af37] hover:bg-white/[0.11]">
              <span className="h-2 w-2 rounded-full bg-[#2dd4bf] shadow-[0_0_18px_rgba(45,212,191,0.75)]" />
              <span className="break-all">{contactEmail}</span>
            </a>
          </div>

          <aside className="rounded-lg border border-white/14 bg-white/[0.08] p-8 shadow-[0_30px_90px_rgba(0,0,0,0.32)] backdrop-blur transition duration-500 hover:-translate-y-2 hover:border-[#d4af37]/45 hover:bg-white/[0.105] hover:shadow-[0_38px_110px_rgba(0,0,0,0.42)]">
            <p className="text-xs font-bold uppercase tracking-[0.28em] text-[#d4af37]">Executive Scope</p>
            <div className="mt-8 grid grid-cols-2 gap-6">
              <div className="group border-l border-[#2dd4bf] pl-5 transition duration-300 hover:border-[#d4af37]">
                <p className="text-5xl font-black">19+</p>
                <p className="mt-3 text-sm leading-6 text-[#dce8e6]">Years of progressive finance leadership</p>
              </div>
              <div className="group border-l border-[#2dd4bf] pl-5 transition duration-300 hover:border-[#d4af37]">
                <p className="text-5xl font-black">150</p>
                <p className="mt-3 text-sm leading-6 text-[#dce8e6]">Finance professionals led globally</p>
              </div>
              <div className="group border-l border-[#2dd4bf] pl-5 transition duration-300 hover:border-[#d4af37]">
                <p className="text-5xl font-black">3</p>
                <p className="mt-3 text-sm leading-6 text-[#dce8e6]">Reporting frameworks: IFRS, US GAAP, Ind AS</p>
              </div>
              <div className="group border-l border-[#2dd4bf] pl-5 transition duration-300 hover:border-[#d4af37]">
                <p className="text-5xl font-black">CFO</p>
                <p className="mt-3 text-sm leading-6 text-[#dce8e6]">Currently serving as Group CFO</p>
              </div>
            </div>
          </aside>
        </div>
      </section>

      <section id="profile" className="mx-auto max-w-7xl px-6 py-24">
        <div className="grid gap-12 lg:grid-cols-[0.72fr_1.28fr]">
          <div>
            <p className="text-sm font-black uppercase tracking-[0.24em] text-[#007a70]">Executive Profile</p>
            <h2 className="mt-4 text-4xl font-black leading-tight text-[#0b1f2a] sm:text-5xl">
              CFO leadership for scale, governance, and growth.
            </h2>
          </div>
          <div className="space-y-6 rounded-lg border border-[#d7c6a5] bg-white p-8 text-[17px] leading-8 text-[#3c4d54] shadow-[0_24px_70px_rgba(11,31,42,0.08)] transition duration-500 hover:-translate-y-1 hover:border-[#007a70]/50 hover:shadow-[0_34px_90px_rgba(11,31,42,0.13)]">
            <p>
              Proven expertise in building scalable finance organizations, driving financial transformation, strengthening governance, and partnering with executive leadership to accelerate business growth.
            </p>
            <p>
              Currently serving as Group CFO, with previous leadership roles including Senior Director - Global Finance and Director - Global Finance for US-based multinational organizations. Extensive experience managing global finance operations supporting North America, Europe, and APAC, while leading cross-functional teams of up to 150 finance professionals.
            </p>
            <p>
              Successfully led finance transformation initiatives involving ERP implementation, process standardization, automation, internal control enhancement, management reporting, KPI development, and finance organization restructuring to improve efficiency, scalability, compliance, and decision-making.
            </p>
          </div>
        </div>
      </section>

      <section id="expertise" className="border-y border-[#d7c6a5] bg-[#e8f2ee]">
        <div className="mx-auto max-w-7xl px-6 py-24">
          <p className="text-sm font-black uppercase tracking-[0.24em] text-[#007a70]">Expertise</p>
          <h2 className="mt-4 max-w-4xl text-4xl font-black leading-tight text-[#0b1f2a] sm:text-5xl">
            End-to-end finance leadership across strategy, operations, reporting, and transformation.
          </h2>
          <div className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {expertise.map((item) => (
              <div key={item} className="group relative overflow-hidden rounded-md border border-[#b8d7cf] bg-white px-5 py-4 text-sm font-semibold text-[#26383d] shadow-[0_12px_35px_rgba(0,122,112,0.08)] transition duration-300 hover:-translate-y-1 hover:border-[#007a70] hover:shadow-[0_18px_45px_rgba(0,122,112,0.14)]">
                <span className="absolute inset-y-0 left-0 w-1 bg-[#007a70] opacity-0 transition duration-300 group-hover:opacity-100" />
                {item}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-24">
        <div className="grid gap-12 lg:grid-cols-[1fr_1fr]">
          <div>
            <p className="text-sm font-black uppercase tracking-[0.24em] text-[#007a70]">Hands-on Finance Operations</p>
            <h2 className="mt-4 text-4xl font-black leading-tight text-[#0b1f2a] sm:text-5xl">
              Finance processes managed from transaction to board reporting.
            </h2>
          </div>
          <div>
            <p className="text-[17px] leading-8 text-[#3c4d54]">
              Hands-on experience managing end-to-end finance processes including Record-to-Report (R2R), Procure-to-Pay (P2P), Order-to-Cash (O2C), payroll, fixed assets, intercompany accounting, statutory reporting, and multi-entity consolidations under IFRS, US GAAP, and Ind AS frameworks.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              {processes.map((item) => (
                <span key={item} className="rounded-full border border-[#b8d7cf] bg-[#f1fbf7] px-4 py-2 text-sm font-bold text-[#174247] transition duration-300 hover:-translate-y-0.5 hover:border-[#007a70] hover:bg-white hover:shadow-[0_10px_28px_rgba(0,122,112,0.13)]">
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="services" className="bg-[#071a23] text-white">
        <div className="mx-auto max-w-7xl px-6 py-24">
          <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
            <div>
              <p className="text-sm font-black uppercase tracking-[0.24em] text-[#d4af37]">Global Outsourced Finance & Accounting Practice</p>
              <h2 className="mt-4 text-4xl font-black leading-tight sm:text-5xl">
                A senior finance partner for ambitious organizations.
              </h2>
              <p className="mt-6 text-[17px] leading-8 text-[#dce8e6]">
                Alongside executive finance leadership, I am building a Global Outsourced Finance & Accounting Practice that partners with startups, SMEs, CPA firms, accounting firms, private equity-backed businesses, and multinational companies across the United States, Canada, the United Kingdom, Australia, and the Middle East.
              </p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {services.map((service) => (
                <div key={service} className="group relative overflow-hidden rounded-md border border-[#2dd4bf]/25 bg-white/[0.07] p-5 text-sm font-semibold leading-6 text-[#f3f8f7] shadow-[0_18px_50px_rgba(0,0,0,0.18)] transition duration-300 hover:-translate-y-1 hover:border-[#d4af37]/70 hover:bg-white/[0.11] hover:shadow-[0_26px_70px_rgba(0,0,0,0.28)]">
                  <span className="absolute left-0 top-0 h-full w-1 bg-[#d4af37] opacity-0 transition duration-300 group-hover:opacity-100" />
                  {service}
                </div>
              ))}
            </div>
          </div>
          <div className="mt-14 border-t border-white/12 pt-8">
            <p className="text-xs font-black uppercase tracking-[0.24em] text-[#d4af37]">Markets Served</p>
            <div className="mt-5 flex flex-wrap gap-3">
              {markets.map((market) => (
                <span key={market} className="rounded-full border border-white/14 px-4 py-2 text-sm text-[#dce8e6] transition duration-300 hover:border-[#d4af37]/70 hover:bg-white/[0.08] hover:text-white">
                  {market}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-24">
        <div className="rounded-lg border border-[#d7c6a5] border-l-4 border-l-[#007a70] bg-white p-8 shadow-[0_28px_90px_rgba(11,31,42,0.10)] transition duration-500 hover:-translate-y-1 hover:border-l-[#d4af37] hover:shadow-[0_38px_110px_rgba(11,31,42,0.16)] sm:p-12">
          <p className="text-sm font-black uppercase tracking-[0.24em] text-[#007a70]">Mission</p>
          <p className="mt-6 text-2xl font-bold leading-10 text-[#0b1f2a]">
            Our mission is to serve as an extension of our clients' finance teams by delivering high-quality, technology-enabled, and cost-effective finance solutions.
          </p>
          <p className="mt-6 text-[17px] leading-8 text-[#3c4d54]">
            Passionate about helping organizations build world-class finance functions that deliver accurate financial information, operational excellence, stronger governance, enhanced profitability, and sustainable long-term growth. Known for combining strategic thinking with execution excellence while fostering high-performance teams and trusted business partnerships.
          </p>
        </div>
      </section>

      <section id="contact" className="border-t border-[#d7c6a5] bg-[#e8f2ee]">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 py-20 lg:grid-cols-[1fr_0.7fr] lg:items-center">
          <div>
            <p className="text-sm font-black uppercase tracking-[0.24em] text-[#007a70]">Contact</p>
            <h2 className="mt-4 text-4xl font-black leading-tight text-[#0b1f2a] sm:text-5xl">
              Discuss a CFO, finance transformation, or outsourced accounting engagement.
            </h2>
          </div>
          <div className="rounded-lg border border-[#b8d7cf] bg-white p-8 shadow-[0_24px_70px_rgba(0,122,112,0.10)] transition duration-500 hover:-translate-y-1 hover:border-[#007a70]/70 hover:shadow-[0_34px_90px_rgba(0,122,112,0.16)]">
            <p className="text-[17px] leading-8 text-[#3c4d54]">
              Available for strategic finance leadership, Virtual CFO services, controller support, finance process outsourcing, and global accounting operations partnerships.
            </p>
            <div className="mt-8 rounded-md border border-[#d7c6a5] bg-[#fbfaf5] p-5">
              <p className="text-xs font-black uppercase tracking-[0.22em] text-[#007a70]">Direct Email</p>
              <a href={`mailto:${contactEmail}`} className="mt-2 block break-all text-base font-black text-[#0b1f2a] transition hover:text-[#007a70]">
                {contactEmail}
              </a>
            </div>
            <button type="button" onClick={() => openInquiry("Send Inquiry")} className="mt-6 inline-block rounded-md bg-[#007a70] px-7 py-4 text-sm font-black uppercase tracking-[0.18em] text-white shadow-[0_18px_45px_rgba(0,122,112,0.22)] transition duration-300 hover:-translate-y-1 hover:bg-[#005f59] hover:shadow-[0_24px_60px_rgba(0,122,112,0.30)]">
              Send Inquiry
            </button>
          </div>
        </div>
      </section>

      <footer className="bg-[#071a23] px-6 py-8 text-center text-sm text-[#dce8e6]">
        <p>Mitesh Dutt - Finance & Accounting Leader | Virtual CFO | Global Outsourced Accounting Partner</p>
        <a href={`mailto:${contactEmail}`} className="mt-3 inline-block break-all font-bold text-[#d4af37] transition hover:text-[#f0cf61]">
          {contactEmail}
        </a>
      </footer>

      <InquiryModal
        open={isInquiryOpen}
        source={inquirySource}
        onClose={() => setIsInquiryOpen(false)}
      />
    </main>
  );
};

export default App;
