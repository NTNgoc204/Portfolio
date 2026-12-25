import { MotionConfig } from "framer-motion";
import { useEffect } from "react";
import Header from "../components/Header";
import { Outlet, useLocation } from "react-router-dom";

function LayoutDefault() {
  const { pathname, hash } = useLocation();

  // Open each page at the top, or at the project named in the hash.
  useEffect(() => {
    const target = hash ? document.getElementById(hash.slice(1)) : null;
    if (target) target.scrollIntoView();
    else window.scrollTo(0, 0);
  }, [pathname, hash]);

  return (
    <div className="min-h-screen bg-paper text-ink">
      <MotionConfig reducedMotion="user">
        <Header />
        <main className="pt-16">
          <Outlet />
        </main>
      </MotionConfig>
    </div>
  );
}

export default LayoutDefault;
