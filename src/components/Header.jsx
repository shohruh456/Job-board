import React from "react";

const Header = () => {
  return (
    <section className="relative overflow-hidden bg-[#392cb8] px-6 py-16 text-white sm:px-10 lg:px-16">
      <div className="absolute inset-x-0 top-0 h-32 bg-[radial-gradient(circle_at_top_center,_rgba(255,255,255,0.18),_transparent_60%)]" />
      <div className="mx-auto flex max-w-7xl flex-col gap-10 lg:flex-row lg:items-center lg:justify-between">
        <div className="max-w-2xl space-y-8">
          <div className="space-y-4">
            
            <h1 className="text-4xl font-semibold leading-tight sm:text-5xl">
              All latest Dream Job is waiting for you
            </h1>
            <p className="max-w-xl text-sm text-slate-200 sm:text-base">
              Find your dream job very easily here by searching the job name. We
              are providing high demands job for all the job seekers.
            </p>
          </div>

          <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
            <label className="relative flex w-full max-w-2xl flex-1 items-center rounded-full bg-white/10 pr-3 shadow-inner ring-1 ring-white/10 focus-within:ring-2 focus-within:ring-cyan-300 sm:px-4">
              <span className="ml-4 text-slate-200">🔍</span>
              <input
                type="text"
                placeholder="Job title or keywords"
                className="w-full bg-transparent px-4 py-3 text-sm text-white placeholder:text-slate-300 focus:outline-none"
              />
            </label>
            <button className="rounded-full bg-[#00c4ff] px-7 py-3 text-sm font-semibold text-slate-950 transition hover:bg-[#46d5ff]">
              Browse Jobs
            </button>
          </div>

          <div className="space-y-3">
            <div className="text-sm font-medium text-slate-200">
              Popular Keyword :
            </div>
            <div className="flex flex-wrap gap-3">
              {[
                "UI/UX Design",
                "Marketing",
                "Software",
                "Education",
                "Medical",
                "Business Ad.",
                "Finance",
                "Engineering",
                "Accounting",
                "Construction",
              ].map((keyword) => (
                <button
                  key={keyword}
                  className="rounded-full border border-white/15 bg-white/10 px-4 py-2 text-xs text-slate-100 transition hover:border-white/30 hover:bg-white/15"
                >
                  {keyword}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-md shrink-0 sm:max-w-lg">
          <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-white/5 p-8 shadow-2xl shadow-slate-950/30 ring-1 ring-white/10">
            <div className="absolute -right-10 top-8 h-52 w-52 rounded-full bg-[#ffac3d]/20 blur-3xl" />
            <div className="absolute -bottom-8 left-8 h-36 w-36 rounded-full bg-[#00c4ff]/20 blur-3xl" />
            <div className="relative flex flex-col items-center gap-6 text-center">
              <div className="flex h-48 w-48 items-center justify-center rounded-full bg-slate-950/70 ring-1 ring-white/10">
                <span className="text-8xl">👨🏽‍💼</span>
              </div>
              <div className="space-y-2">
                <div className="text-lg font-semibold">
                  Your dream job is closer
                </div>
                <p className="text-sm text-slate-300">
                  Explore top companies and new remote opportunities today.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Header;
