import { motion } from "framer-motion";
import { ExternalLink, GitBranch, Smartphone } from "lucide-react";
import ProjectLogoPanel from "../../components/ProjectLogoPanel";
import { projectsData } from "../../data/projects";
import { fadeUp, inView, popIn, stagger } from "../../utils/motion";

const featuredProjects = projectsData.filter((project) => project.featured);

function ProjectPage() {
  return (
    <div className="mx-auto w-full max-w-5xl px-5 py-16 sm:px-8 lg:py-20">
      <motion.div variants={stagger} initial="hidden" animate="show">
        <motion.h1 variants={fadeUp} className="page-title">
          Projects
        </motion.h1>
        <motion.p variants={fadeUp} className="mt-4 max-w-2xl text-lg leading-relaxed text-muted">
          University projects where I worked on the front end, most recent first.
        </motion.p>
      </motion.div>

      <div className="mt-6">
        {featuredProjects.map((project) => {
          const [name, subtitle] = project.title.split(" | ");

          return (
            <motion.article
              {...inView}
              key={project.id}
              id={`project-${project.id}`}
              className="grid scroll-mt-16 gap-6 border-b border-line py-12 last:border-b-0 lg:grid-cols-[1.1fr_1.3fr] lg:gap-12"
            >
              <motion.div variants={fadeUp} className="group">
                <ProjectLogoPanel logo={project.logo} />
                <h2 className="section-title mt-5 flex items-center gap-3">
                  <project.icon size={24} className="shrink-0 text-accent" aria-hidden="true" />
                  {name}
                </h2>
                {subtitle ? <p className="mt-1">{subtitle}</p> : null}
                <p className="mt-3 text-sm text-muted">{project.role}</p>
                <p className="mt-1 text-sm text-muted">{project.duration}</p>
              </motion.div>

              <motion.div variants={fadeUp}>
                <p className="leading-relaxed">{project.description}</p>
                <ul className="mt-4 list-disc space-y-2 pl-5 leading-relaxed text-muted marker:text-accent">
                  {project.bullets?.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
                <motion.ul variants={stagger} className="mt-6 flex flex-wrap gap-2" aria-label="Technologies">
                  {project.tags.map((tag) => (
                    <motion.li key={tag} variants={popIn} className="rounded-md bg-tint px-2.5 py-1 text-sm">
                      {tag}
                    </motion.li>
                  ))}
                </motion.ul>

                <div className="mt-7 flex flex-wrap items-center gap-3">
                  {project.demoLink ? (
                    <a
                      href={project.demoLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-primary"
                    >
                      <ExternalLink size={16} aria-hidden="true" />
                      Live demo
                    </a>
                  ) : null}
                  {project.demoNote ? <span className="text-sm text-muted">{project.demoNote}</span> : null}
                  {project.githubLink ? (
                    <a
                      href={project.githubLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-secondary"
                    >
                      <GitBranch size={16} aria-hidden="true" />
                      View code
                    </a>
                  ) : null}
                  {project.isPrivateGithub ? (
                    <span className="text-sm text-muted">Private repository</span>
                  ) : null}
                  {project.apkLink ? (
                    <a href={project.apkLink} download className="btn btn-secondary">
                      <Smartphone size={16} aria-hidden="true" />
                      Download APK
                    </a>
                  ) : null}
                </div>
              </motion.div>
            </motion.article>
          );
        })}
      </div>
    </div>
  );
}

export default ProjectPage;
