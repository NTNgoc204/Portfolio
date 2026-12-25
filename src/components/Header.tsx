
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { Download, FileText, Menu, X } from "lucide-react";
import { useState } from "react";
import { NavLink } from "react-router-dom";

const navItems = [
  { label: "Home", path: "/" },
  { label: "About", path: "/about" },
  { label: "Projects", path: "/projects" },
  { label: "Contact", path: "/contact" },
] as const;

function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 200, damping: 30 });

  return (
    <nav className="fixed left-0 right-0 top-0 z-50 border-b border-line bg-white">
      <div className="mx-auto flex h-16 w-full max-w-5xl items-center px-5 sm:px-8">
        <div className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-1 md:flex">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === "/"}
              className={({ isActive }) =>
                `group relative isolate rounded-lg px-3 py-2.5 text-sm lg:px-4 font-medium transition-colors ${
                  isActive ? "text-accent" : "text-muted hover:text-ink"
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {item.label}
                  {isActive ? (
                    <motion.span
                      layoutId="nav-indicator"
                      className="absolute inset-0 -z-10 rounded-lg bg-tint"
                      transition={{ type: "spring", stiffness: 420, damping: 32 }}
                    />
                  ) : null}
                </>
              )}
            </NavLink>
          ))}
        </div>

        <div className="ml-auto hidden items-center gap-2 md:flex">
          <a
            href="https://drive.google.com/file/d/1PwrIkvE6aJLTlx7qt7cw-YcoTgS2bkOY/view?usp=sharing"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-secondary"
          >
            <FileText size={16} />
            View CV
          </a>
          <a
            href="https://drive.google.com/uc?export=download&id=1PwrIkvE6aJLTlx7qt7cw-YcoTgS2bkOY"
            download
            className="btn btn-secondary px-3"
            title="Download CV"
            aria-label="Download CV"
          >
            <Download size={16} />
          </a>
        </div>

        <button
          type="button"
          onClick={() => setIsMenuOpen((current) => !current)}
          className="ml-auto flex h-11 w-11 items-center justify-center rounded-lg text-ink hover:bg-paper md:hidden"
          aria-label="Toggle menu"
          aria-expanded={isMenuOpen}
        >
          {isMenuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      <AnimatePresence>
        {isMenuOpen ? (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden border-t border-line bg-white md:hidden"
          >
            <div className="space-y-2 px-4 py-4">
              {navItems.map((item) => (
                <NavLink
                  key={item.path}
                  to={item.path}
                  end={item.path === "/"}
                  onClick={() => setIsMenuOpen(false)}
                  className={({ isActive }) =>
                    `block rounded-lg px-4 py-3 font-medium transition-colors ${
                      isActive
                        ? "bg-tint text-accent"
                        : "text-muted hover:bg-paper hover:text-ink"
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}

              <div className="flex gap-2 pt-2">
                <a
                  href="https://drive.google.com/file/d/1PwrIkvE6aJLTlx7qt7cw-YcoTgS2bkOY/view?usp=sharing"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary flex-1"
                >
                  View CV
                </a>
                <a
                  href="https://drive.google.com/uc?export=download&id=1PwrIkvE6aJLTlx7qt7cw-YcoTgS2bkOY"
                  download
                  className="btn btn-secondary px-3"
                  title="Download CV"
            aria-label="Download CV"
                >
                  <Download size={18} />
                </a>
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>

      {/* Reading progress */}
      <motion.div
        style={{ scaleX: progress }}
        className="absolute inset-x-0 -bottom-px h-0.5 origin-left bg-accent"
        aria-hidden="true"
      />
    </nav>
  );
}

export default Header;
