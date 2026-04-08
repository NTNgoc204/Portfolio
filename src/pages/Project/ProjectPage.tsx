import { motion } from "framer-motion";
import { ExternalLink, GitBranch, Sparkles } from "lucide-react";
import { useState } from "react";
import { projectsData } from "../../data/projects";


const featuredProjects = projectsData.filter((project) => project.featured);
const moreProjects = projectsData.filter((project) => !project.featured);

function ProjectPage() {
  const [hoveredProjectId, setHoveredProjectId] = useState<number | null>(null);

  return (
    <div className="bg-slate-950 py-20">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="mb-16 text-center"
        >
          <h1 className="mb-5 text-5xl font-bold sm:text-6xl">
            <span className="bg-linear-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
              Featured Projects
            </span>
          </h1>
          <p className="mx-auto max-w-3xl text-lg text-slate-400">
            A showcase of random sample projects. Replace these with your real production work and links.
          </p>
        </motion.div>

        <div className="mb-20 space-y-10">
          {featuredProjects.map((project, index) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: index * 0.1 }}
              className="group overflow-hidden rounded-3xl border border-slate-800 bg-slate-900"
              onMouseEnter={() => setHoveredProjectId(project.id)}
              onMouseLeave={() => setHoveredProjectId(null)}
            >
              <div className="grid gap-8 p-8 lg:grid-cols-2">
                <div className="relative overflow-hidden rounded-2xl">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="aspect-video w-full object-cover transition duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-linear-to-t from-slate-950 via-slate-900/20 to-transparent" />
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: hoveredProjectId === project.id ? 1 : 0 }}
                    className="absolute inset-0 flex items-center justify-center gap-4"
                  >
                    <a
                      href={project.demoLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-full border border-white/20 bg-white/10 p-3 text-white backdrop-blur-sm transition hover:bg-white/20"
                    >
                      <ExternalLink size={20} />
                    </a>
                    <a
                      href={project.githubLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-full border border-white/20 bg-white/10 p-3 text-white backdrop-blur-sm transition hover:bg-white/20"
                    >
                      <GitBranch size={20} />
                    </a>
                  </motion.div>
                </div>

                <div className="flex flex-col justify-center">
                  <div className="mb-4 inline-flex w-fit items-center gap-2 rounded-full border border-blue-500/20 bg-blue-500/10 px-3 py-1 text-sm text-blue-300">
                    <Sparkles size={15} />
                    Featured Project
                  </div>

                  <h2 className="mb-4 text-3xl font-bold text-white">{project.title}</h2>
                  <p className="mb-6 text-slate-400">{project.description}</p>

                  <div className="mb-6 flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={`${project.id}-${tag}`}
                        className="rounded-lg border border-slate-700 bg-slate-800 px-3 py-1 text-xs text-slate-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="flex gap-4">
                    <a
                      href={project.demoLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-linear-to-r from-blue-600 to-purple-600 px-5 py-2.5 text-sm font-medium text-white transition hover:from-blue-500 hover:to-purple-500"
                    >
                      <ExternalLink size={16} />
                      Live Demo
                    </a>
                    <a
                      href={project.githubLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-slate-700 px-5 py-2.5 text-sm font-medium text-slate-200 transition hover:border-slate-600 hover:bg-slate-800"
                    >
                      <GitBranch size={16} />
                      View Code
                    </a>
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
        >
          <h2 className="mb-8 text-3xl font-bold text-white">More Projects</h2>
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {moreProjects.map((project, index) => (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: index * 0.06 }}
                className="overflow-hidden rounded-2xl border border-slate-800 bg-slate-900"
              >
                <img src={project.image} alt={project.title} className="h-44 w-full object-cover" />
                <div className="space-y-4 p-6">
                  <h3 className="text-xl font-semibold text-white">{project.title}</h3>
                  <p className="text-sm leading-relaxed text-slate-400">{project.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={`${project.id}-${tag}`}
                        className="rounded-lg border border-slate-700 bg-slate-800 px-3 py-1 text-xs text-slate-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.article>
            ))}
          </div>

          <p className="mt-8 rounded-xl border border-slate-800 bg-slate-900 p-4 text-sm text-slate-400">
            TODO: These are random sample projects. Replace with your actual project content and real URLs.
          </p>
        </motion.section>
      </div>
    </div>
  );
}

export default ProjectPage;
