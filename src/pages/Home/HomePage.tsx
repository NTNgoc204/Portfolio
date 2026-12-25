import { motion } from "framer-motion";
import { BriefcaseBusiness, ChevronRight, GraduationCap, MapPin, Search, type LucideIcon } from "lucide-react";
import { Fragment } from "react";
import { Link } from "react-router-dom";
import EmailLink from "../../components/EmailLink";
import ProjectLogoPanel from "../../components/ProjectLogoPanel";
import TiltCard from "../../components/TiltCard";
import { profileData } from "../../data/profile";
import { projectsData } from "../../data/projects";
import { techStackData } from "../../data/techStack";
import type { ProfileFact } from "../../types/portfolio";
import { fadeUp, inView, popIn, stagger } from "../../utils/motion";

const facts: (ProfileFact & { label: string; icon: LucideIcon })[] = [
  { label: "Based in", value: profileData.contact.location, icon: MapPin },
  { label: "Education", ...profileData.education, icon: GraduationCap },
  { label: "Experience", ...profileData.internship, icon: BriefcaseBusiness },
  { label: "Looking for", ...profileData.availability, icon: Search },
];

const container = "mx-auto w-full max-w-5xl px-5 sm:px-8";

// Each word of the name rises from behind its own baseline.
const wordRise = {
  hidden: { y: "110%" },
  show: { y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] as const } },
};

function HomePage() {
  return (
    <>
      <div className="hero-backdrop">
        <motion.section
          variants={stagger}
          initial="hidden"
          animate="show"
          className={`${container} grid items-center gap-12 py-16 lg:grid-cols-[1.35fr_1fr] lg:gap-16 lg:py-24`}
        >
          <motion.div variants={stagger}>
            <h1 className="page-title leading-tight">
              <motion.span variants={fadeUp} className="block">
                Hi, I&apos;m
              </motion.span>{" "}
              {profileData.fullName.split(" ").map((word) => (
                <Fragment key={word}>
                  <span className="-mb-[0.2em] inline-block overflow-hidden pb-[0.2em]">
                    <motion.span variants={wordRise} className="inline-block">
                      {word}
                    </motion.span>
                  </span>{" "}
                </Fragment>
              ))}
            </h1>
            <motion.p variants={fadeUp} className="mt-3 text-xl text-accent">
              {profileData.headline}
            </motion.p>
            <motion.p variants={fadeUp} className="mt-6 max-w-xl text-lg leading-relaxed text-muted">
              {profileData.heroDescription}
            </motion.p>

            <motion.div variants={fadeUp} className="mt-8 flex flex-wrap items-center gap-3">
              <Link to="/projects" className="btn btn-primary">
                See my projects
              </Link>
              <Link to="/contact" className="btn btn-secondary">
                Contact me
              </Link>
              {profileData.socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  title={social.label}
                  className="flex h-11 w-11 items-center justify-center rounded-lg text-muted transition-colors hover:bg-tint hover:text-accent"
                >
                  <social.icon size={20} aria-hidden="true" />
                </a>
              ))}
            </motion.div>
          </motion.div>

          <motion.div variants={fadeUp}>
            <TiltCard>
              <motion.dl variants={stagger} className="grid gap-6 rounded-2xl border border-line bg-white p-6 sm:grid-cols-2 sm:p-8 lg:grid-cols-1">
                {facts.map((fact) => (
                  <motion.div key={fact.label} variants={stagger} className="grid grid-cols-[1.5rem_1fr] gap-x-4">
                    <motion.span variants={popIn} className="mt-0.5 text-accent">
                      <fact.icon size={20} aria-hidden="true" />
                    </motion.span>
                    <div>
                      <dt className="text-sm text-muted">{fact.label}</dt>
                      <dd className="mt-0.5 font-medium leading-snug">{fact.value}</dd>
                      {fact.note && <dd className="mt-0.5 text-sm text-muted">{fact.note}</dd>}
                    </div>
                  </motion.div>
                ))}
              </motion.dl>
            </TiltCard>
          </motion.div>
        </motion.section>
      </div>

      <motion.section {...inView} className={`${container} py-16`}>
        <motion.h2 variants={fadeUp} className="section-title">
          About me
        </motion.h2>
        <motion.div variants={fadeUp} className="mt-6">
          <div className="grid gap-x-8 gap-y-4 leading-relaxed text-muted sm:grid-cols-2">
            {profileData.quickIntro.map((line) => (
              <p key={line}>{line}</p>
            ))}
          </div>
          <Link to="/about" className="text-link mt-5">
            More about me
          </Link>
        </motion.div>
      </motion.section>

      <section className="border-y border-line bg-white py-16">
        <div className={container}>
          <motion.h2 {...inView} variants={fadeUp} className="section-title">
            Projects
          </motion.h2>
          <ul className="mt-8 grid gap-x-8 gap-y-12 sm:grid-cols-2">
            {projectsData.map((project) => (
              <motion.li key={project.id} {...inView} variants={fadeUp}>
                <Link to={`/projects#project-${project.id}`} className="group block rounded-xl">
                  <ProjectLogoPanel logo={project.logo} />
                  <span className="mt-4 flex items-center gap-2.5 text-lg font-semibold transition-colors group-hover:text-accent">
                    <project.icon size={20} className="shrink-0 text-accent" aria-hidden="true" />
                    {project.title.split(" | ")[0]}
                    <ChevronRight
                      size={18}
                      className="ml-auto shrink-0 text-muted transition duration-300 group-hover:translate-x-1 group-hover:text-accent"
                      aria-hidden="true"
                    />
                  </span>
                  <span className="mt-2 block text-sm leading-relaxed text-muted">{project.description}</span>
                </Link>
              </motion.li>
            ))}
          </ul>
        </div>
      </section>

      <motion.section {...inView} className={`${container} py-16`}>
        <motion.h2 variants={fadeUp} className="section-title">
          Skills
        </motion.h2>
        <motion.dl variants={stagger} className="mt-6 divide-y divide-line">
          {techStackData.map((group) => (
            <motion.div key={group.title} variants={stagger} className="grid gap-3 py-5 sm:grid-cols-[10rem_1fr] sm:gap-6">
              <dt className="text-sm text-muted sm:pt-0.5">{group.title}</dt>
              <dd className="flex flex-wrap gap-x-6 gap-y-3 lg:gap-x-8">
                {group.items.map((item) => (
                  <motion.span
                    key={item.name}
                    variants={popIn}
                    whileHover={{ y: -3 }}
                    className="inline-flex items-center gap-2 font-medium"
                  >
                    <item.icon size={18} style={{ color: item.color }} aria-hidden="true" />
                    {item.name}
                  </motion.span>
                ))}
              </dd>
            </motion.div>
          ))}
        </motion.dl>
      </motion.section>

      <div className="bg-tint">
        <motion.section {...inView} className={`${container} py-16`}>
          <motion.h2 variants={fadeUp} className="section-title">
            Get in touch
          </motion.h2>
          <motion.div variants={fadeUp} className="mt-4">
            <p className="leading-relaxed text-muted">
              If you are hiring a front-end developer, I would be glad to hear from you.
            </p>
            <EmailLink email={profileData.contact.email} className="text-link mt-2 text-lg" />
          </motion.div>
        </motion.section>
      </div>
    </>
  );
}

export default HomePage;
