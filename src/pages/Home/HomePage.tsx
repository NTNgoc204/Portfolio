import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { profileData } from "../../data/profile";
import { techStackData } from "../../data/techStack";

function HomePage() {
  return (
    <div className="bg-slate-950">
      <section className="relative flex min-h-screen items-center overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-linear-to-br from-blue-950 via-slate-950 to-purple-950" />
          <motion.div
            animate={{ y: [0, -12, 0] }}
            transition={{ duration: 8, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
            className="absolute -left-16 top-24 h-72 w-72 rounded-full bg-blue-500/20 blur-3xl"
          />
          <motion.div
            animate={{ y: [0, 18, 0] }}
            transition={{ duration: 10, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
            className="absolute -right-8 bottom-24 h-72 w-72 rounded-full bg-purple-500/20 blur-3xl"
          />
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] bg-size-[4rem_4rem] mask-[radial-gradient(ellipse_85%_55%_at_50%_0%,#000_65%,transparent_110%)]" />
        </div>

        <div className="relative mx-auto w-full max-w-7xl px-4 py-5 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: "easeOut" }}
            className="mx-auto max-w-4xl text-center"
          >
            <h1 className="mb-6 text-5xl font-bold leading-tight text-white sm:text-6xl lg:text-7xl">
              <span className="text-white">{profileData.headline}</span>
              <br />
              <span className="bg-linear-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                {profileData.tagline}
              </span>
            </h1>
            <p className="mx-auto mb-10 max-w-3xl text-lg leading-relaxed text-slate-300 sm:text-xl">
              {profileData.heroDescription}
            </p>

            <div className="flex flex-wrap justify-center gap-4">
              <Link
                to="/projects"
                className="inline-flex items-center gap-2 rounded-full bg-linear-to-r from-blue-600 to-purple-600 px-7 py-3.5 font-medium text-white transition hover:scale-[1.02] hover:from-blue-500 hover:to-purple-500"
              >
                Check Out My Work
                <ArrowRight size={18} />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center rounded-full border border-slate-700 px-7 py-3.5 font-medium text-white transition hover:border-slate-600 hover:bg-slate-900"
              >
                Say Hi
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="relative py-20">
        <div className="mx-auto w-full max-w-4xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45 }}
            className="text-center"
          >
            <h2 className="mb-6 text-3xl font-bold text-white sm:text-4xl">Quick Intro</h2>
            <div className="space-y-4 text-lg leading-relaxed text-slate-300">
              {profileData.quickIntro.map((line) => (
                <p key={line}>{line}</p>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      <section className="relative py-20">
        <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45 }}
            className="mb-12 text-center"
          >
            <h2 className="mb-4 text-3xl font-bold text-white sm:text-4xl">Tech Stack</h2>
            <p className="text-slate-400">Technologies I work with</p>
          </motion.div>

          <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
            {techStackData.map((item, index) => (
              <motion.div
                key={item.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: index * 0.04 }}
                className="group"
              >
                <div className="flex flex-col items-center gap-3 rounded-xl border border-slate-800 bg-slate-900 p-6 transition-all hover:border-slate-700">
                  <item.icon
                    size={40}
                    style={{ color: item.color }}
                    className="transition-transform group-hover:scale-110"
                  />
                  <span className="text-center text-sm font-medium text-slate-300">{item.name}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}

export default HomePage;
