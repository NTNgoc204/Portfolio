import { motion } from "framer-motion";
import { ExternalLink, GitBranch, Sparkles, Smartphone } from "lucide-react";
import { useState } from "react";
import { projectsData } from "../../data/projects";


const featuredProjects = projectsData.filter((project) => project.featured);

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
              My Projects
            </span>
          </h1>
          <p className="mx-auto max-w-3xl text-lg text-slate-400">
            A showcase of the production-ready projects I have designed and developed.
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
                <div className="flex items-center justify-center">
                  <div className="relative overflow-hidden rounded-2xl aspect-video w-full">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-linear-to-t from-slate-950 via-slate-900/20 to-transparent" />
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: hoveredProjectId === project.id ? 1 : 0 }}
                      className="absolute inset-0 flex items-center justify-center gap-4"
                    >
                      {project.demoLink && (
                        <a
                          href={project.demoLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="rounded-full border border-white/20 bg-white/10 p-3 text-white backdrop-blur-sm transition hover:bg-white/20"
                        >
                          <ExternalLink size={20} />
                        </a>
                      )}
                      {project.githubLink && (
                        <a
                          href={project.githubLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="rounded-full border border-white/20 bg-white/10 p-3 text-white backdrop-blur-sm transition hover:bg-white/20"
                        >
                          <GitBranch size={20} />
                        </a>
                      )}
                    </motion.div>
                  </div>
                </div>

                <div className="flex flex-col justify-center">
                  <div className="mb-4 flex flex-wrap gap-2 items-center">
                    <div className="inline-flex w-fit items-center gap-2 rounded-full border border-blue-500/20 bg-blue-500/10 px-3 py-1 text-sm text-blue-300">
                      <Sparkles size={15} />
                      Featured Project
                    </div>
                    {project.duration && (
                      <span className="text-xs text-slate-400 bg-slate-950 border border-slate-800 px-3 py-1 rounded-full">
                        {project.duration}
                      </span>
                    )}
                  </div>

                  <h2 className="mb-2 text-3xl font-bold text-white">{project.title}</h2>
                  {project.role && (
                    <p className="mb-4 text-purple-400 font-semibold text-sm">
                      Role: {project.role}
                    </p>
                  )}

                  <p className="mb-4 text-slate-300 text-sm leading-relaxed">{project.description}</p>

                  {project.bullets && project.bullets.length > 0 && (
                    <ul className="mb-6 space-y-2 text-sm text-slate-400 pl-1 list-none">
                      {project.bullets.map((bullet, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <span className="text-blue-400 mt-1 select-none">•</span>
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  )}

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

                  <div className="flex flex-wrap gap-4">
                    {project.demoLink && (
                      <a
                        href={project.demoLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-full bg-linear-to-r from-blue-600 to-purple-600 px-5 py-2.5 text-sm font-medium text-white transition hover:from-blue-500 hover:to-purple-500"
                      >
                        <ExternalLink size={16} />
                        Live Demo
                      </a>
                    )}
                    {project.apkLink && (
                      <a
                        href={project.apkLink}
                        download
                        className="inline-flex items-center gap-2 rounded-full border border-slate-700 bg-slate-900 px-5 py-2.5 text-sm font-medium text-slate-200 transition hover:border-slate-600 hover:bg-slate-800"
                        title="Download APK"
                      >
                        <Smartphone size={16} />
                        Download APK
                      </a>
                    )}
                    {project.githubLink && (
                      <div className="flex items-center gap-2">
                        <a
                          href={project.githubLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 rounded-full border border-slate-700 px-5 py-2.5 text-sm font-medium text-slate-200 transition hover:border-slate-600 hover:bg-slate-800"
                        >
                          <GitBranch size={16} />
                          View Code
                        </a>
                        {project.isPrivateGithub && (
                          <span className="text-xs text-slate-500 italic bg-slate-900 border border-slate-800/80 px-2.5 py-1 rounded-md">
                            (Private Repository)
                          </span>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </div>
  );
}

export default ProjectPage;
