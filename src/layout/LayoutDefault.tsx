import Header from "../components/Header";
import { Outlet } from "react-router-dom";

function LayoutDefault() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <Header />
      <main className="pt-16">
        <Outlet />
      </main>
    </div>
  );
}

export default LayoutDefault;
