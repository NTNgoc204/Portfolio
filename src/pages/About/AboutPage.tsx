import { motion, useScroll, useSpring } from "framer-motion";
import { Award } from "lucide-react";
import { useRef } from "react";
import { profileData } from "../../data/profile";
import { timelineData } from "../../data/timeline";
import { fadeUp, inView, popIn, stagger } from "../../utils/motion";

const sectionClass = "border-t border-line py-14";

function AboutPage() {
  // The timeline line draws itself as the reader scrolls past it.
  const timelineRef = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: timelineRef, offset: ["start 0.75", "end 0.75"] });
  const lineProgress = useSpring(scrollYProgress, { stiffness: 140, damping: 28 });

  return (
    <div className="mx-auto w-full max-w-5xl px-5 sm:px-8">
      <motion.section variants={stagger} initial="hidden" animate="show" className="py-16 lg:py-20">
        <motion.h1 variants={fadeUp} className="page-title">
          About me
        </motion.h1>
        <div className="mt-8 max-w-3xl space-y-5 text-lg leading-relaxed text-muted">
          {profileData.aboutStory.map((paragraph) => (
            <motion.p key={paragraph} variants={fadeUp}>{paragraph}</motion.p>
          ))}
        </div>
      </motion.section>

      <section className={sectionClass}>
        <h2 className="section-title">Timeline</h2>
        <ol ref={timelineRef} className="relative mt-8">
          <span className="absolute bottom-1 left-5 top-0 lg:left-49 w-px bg-line" aria-hidden="true" />
          <motion.span
            style={{ scaleY: lineProgress }}
            className="absolute bottom-1 left-[1.1875rem] top-0 lg:left-[12.1875rem] w-0.5 origin-top bg-accent"
            aria-hidden="true"
          />
          {/* The last item's background hides the line below its icon. */}
          {timelineData.map((item) => (
            <motion.li key={item.title} {...inView} className="relative pb-10 pl-16 last:bg-paper last:pb-0 lg:pl-60">
              <motion.span variants={popIn} className="absolute left-0 top-0 flex h-10 w-10 lg:left-44 items-center justify-center rounded-full bg-tint text-accent">
                <item.icon size={18} aria-hidden="true" />
              </motion.span>
              <motion.p variants={fadeUp} className="text-sm text-muted lg:absolute lg:left-0 lg:top-2.5">
                {item.year}
              </motion.p>
              <motion.div variants={fadeUp} className="max-w-2xl lg:pt-1.5">
                <h3 className="mt-1 text-lg font-semibold lg:mt-0">{item.title}</h3>
                <p className="mt-0.5">{item.organization}</p>
                <p className="mt-2 leading-relaxed text-muted">{item.description}</p>
              </motion.div>
            </motion.li>
          ))}
        </ol>
      </section>

      <motion.section {...inView} className={sectionClass}>
        <motion.h2 variants={fadeUp} className="section-title">
          Awards
        </motion.h2>
        <ul className="mt-6 grid gap-x-8 gap-y-5 sm:grid-cols-2">
          {profileData.awards.map((award) => (
            <motion.li key={award.term} variants={fadeUp} className="flex items-center gap-4">
              <motion.span variants={popIn} className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-tint text-accent">
                <Award size={18} aria-hidden="true" />
              </motion.span>
              <div>
                <p className="font-semibold">{award.title}</p>
                <p className="text-sm text-muted">
                  {award.organization}, {award.term}
                </p>
              </div>
            </motion.li>
          ))}
        </ul>
      </motion.section>

      <motion.section {...inView} className={sectionClass}>
        <motion.h2 variants={fadeUp} className="section-title">
          Interests
        </motion.h2>
        <ul className="mt-6 flex flex-wrap gap-2">
          {profileData.interests.map((interest) => (
            <motion.li key={interest} variants={popIn} className="rounded-md bg-tint px-2.5 py-1 text-sm">
              {interest}
            </motion.li>
          ))}
        </ul>
      </motion.section>
    </div>
  );
}

export default AboutPage;
