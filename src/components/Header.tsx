
import { AnimatePresence, motion } from "framer-motion";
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

  return (
    <motion.nav
      initial={{ y: -72, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.45, ease: "easeOut" }}
      className="fixed left-0 right-0 top-0 z-50 border-b border-slate-800/80 bg-slate-900/80 backdrop-blur-xl"
    >
      <div className="mx-auto flex h-16 w-full max-w-7xl items-center px-4 sm:px-6 lg:px-8">
        <div className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-1 md:flex">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === "/"}
              className={({ isActive }) =>
                `group relative rounded-full px-5 py-2 text-sm font-medium transition-colors ${
                  isActive ? "text-white" : "text-slate-300 hover:text-white"
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {item.label}
                  {isActive ? (
                    <motion.span
                      layoutId="nav-indicator"
                      className="absolute inset-0 -z-10 rounded-full border border-slate-700 bg-slate-800"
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
            className="inline-flex items-center gap-2 rounded-full bg-linear-to-r from-blue-600 to-purple-600 px-4 py-2 text-sm font-medium text-white transition hover:from-blue-500 hover:to-purple-500"
          >
            <FileText size={16} />
            View CV
          </a>
          <a
            href="https://drive.google.com/uc?export=download&id=1PwrIkvE6aJLTlx7qt7cw-YcoTgS2bkOY"
            download
            className="inline-flex items-center rounded-full border border-slate-700 p-2 text-slate-300 transition hover:border-slate-600 hover:bg-slate-800 hover:text-white"
            title="Download CV"
          >
            <Download size={16} />
          </a>
        </div>

        <button
          type="button"
          onClick={() => setIsMenuOpen((current) => !current)}
          className="ml-auto rounded-lg p-2 text-slate-300 transition hover:bg-slate-800 hover:text-white md:hidden"
          aria-label="Toggle menu"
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
            className="overflow-hidden border-t border-slate-800 bg-slate-900 md:hidden"
          >
            <div className="space-y-2 px-4 py-4">
              {navItems.map((item) => (
                <NavLink
                  key={item.path}
                  to={item.path}
                  end={item.path === "/"}
                  onClick={() => setIsMenuOpen(false)}
                  className={({ isActive }) =>
                    `block rounded-lg px-4 py-2.5 text-sm font-medium transition ${
                      isActive
                        ? "bg-linear-to-r from-blue-600 to-purple-600 text-white"
                        : "text-slate-300 hover:bg-slate-800 hover:text-white"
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
                  className="flex-1 rounded-lg bg-linear-to-r from-blue-600 to-purple-600 px-4 py-2.5 text-center text-sm font-medium text-white"
                >
                  View CV
                </a>
                <a
                  href="https://drive.google.com/uc?export=download&id=1PwrIkvE6aJLTlx7qt7cw-YcoTgS2bkOY"
                  download
                  className="rounded-lg border border-slate-700 px-3 py-2.5 text-slate-300 transition hover:bg-slate-800 hover:text-white"
                  title="Download CV"
                >
                  <Download size={18} />
                </a>
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </motion.nav>
  );
}

export default Header;
