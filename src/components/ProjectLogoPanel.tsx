import type { ProjectLogo } from "../types/portfolio";

function ProjectLogoPanel({ logo }: { logo: ProjectLogo }) {
  return (
    <span className="logo-panel flex aspect-video items-center justify-center overflow-hidden rounded-xl border border-line">
      <img
        src={logo.src}
        alt={logo.alt}
        className="h-3/5 w-3/5 object-contain transition duration-500 ease-out group-hover:scale-105"
      />
    </span>
  );
}

export default ProjectLogoPanel;
