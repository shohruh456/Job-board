import React from "react";

const Navbar = () => {
  return (
    <header className="bg-[#392cb8] text-white shadow-sm">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <div className="flex items-center gap-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-white/15 text-xl font-bold text-white shadow-sm ring-1 ring-white/10">
            M
          </div>
          <div>
            <div className="text-lg font-semibold tracking-[0.08em]">
              Masterjobs
            </div>
          </div>
        </div>

        <div className="hidden items-center gap-8 md:flex">
          <a
            href="#"
            className="text-sm font-medium transition hover:text-slate-200"
          >
            Home
          </a>
          <a
            href="#"
            className="text-sm font-medium transition hover:text-slate-200"
          >
            Category
          </a>
          <a
            href="#"
            className="text-sm font-medium transition hover:text-slate-200"
          >
            Companies
          </a>
          <a
            href="#"
            className="text-sm font-medium transition hover:text-slate-200"
          >
            Latest Jobs
          </a>
          <a
            href="#"
            className="text-sm font-medium transition hover:text-slate-200"
          >
            Post a Job
          </a>
        </div>

        <div className="flex items-center gap-3">
          <div className="hidden items-center gap-4 md:flex">
            <a
              href="#"
              className="text-sm font-medium transition hover:text-slate-200"
            >
              Login
            </a>
            <span className="text-sm text-slate-300">/</span>
            <a
              href="#"
              className="text-sm font-medium transition hover:text-slate-200"
            >
              Register
            </a>
          </div>
          <button className="rounded-full bg-[#ff6a24] px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-orange-500/20 transition hover:bg-[#ff7d3f]">
            Upload CV
          </button>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
