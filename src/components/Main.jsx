import React from "react";

const cardData = [
  { icon: "⭐", title: "5 Star Reviews", jobs: "Customer" },
  { icon: "🧑🏽‍💼", title: "10.4K", jobs: "Job Vacancy" },
  { icon: "🏢", title: "10K+", jobs: "Companies enrolled" },
  { icon: "👨🏾‍🎓", title: "1M", jobs: "Active members" },
  { icon: "👩🏾‍💼", title: "Talent Match", jobs: "Ready to hire" },
  { icon: "📈", title: "Fast Growth", jobs: "Career boost" },
];

const Main = () => {
  return (
    <>
      <div className="bg-slate-100 px-6 py-6 text-slate-950 sm:px-10 lg:px-16">
        <div className="mx-auto max-w-7xl overflow-x-auto rounded-full bg-slate-900/95 px-4 py-3 text-sm text-slate-100 shadow-lg shadow-slate-950/10 sm:px-6 md:text-base">
          <div className="flex min-w-max items-center gap-4 whitespace-nowrap text-slate-100">
            {[
              "Product designer",
              "Marketing",
              "Font-end",
              "3d illustrator",
              "Graphics Designer",
              "ux designer",
            ].map((item) => (
              <span
                key={item}
                className="rounded-full border border-slate-100/15 bg-white/5 px-4 py-2 transition hover:bg-white/10"
              >
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>

      <main className="bg-slate-50 px-6 py-16 text-slate-950 sm:px-10 lg:px-16">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
            <div className="grid gap-6 sm:grid-cols-2">
              {cardData.map((card) => (
                <div
                  key={card.title}
                  className="rounded-[2rem] bg-white p-6 shadow-[0_20px_60px_rgba(15,23,42,0.08)]"
                >
                  <div className="mb-4 inline-flex h-14 w-14 items-center justify-center rounded-3xl bg-slate-950/5 text-2xl">
                    {card.icon}
                  </div>
                  <p className="text-sm text-slate-500">{card.jobs}</p>
                  <h3 className="mt-3 text-2xl font-semibold text-slate-950">
                    {card.title}
                  </h3>
                </div>
              ))}
            </div>

            <div className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-[0_20px_60px_rgba(15,23,42,0.06)]">
              <p className="text-sm uppercase tracking-[0.25em] text-slate-500">
                Master job has 1 Million active members registered globally
              </p>
              <h2 className="mt-6 text-3xl font-semibold text-slate-950 sm:text-4xl">
                Create your account
              </h2>
              <p className="mt-4 text-sm leading-7 text-slate-600">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut et
                massa mi. Aliquam in hendrerit purus.
              </p>
              <div className="mt-8 space-y-4">
                {[
                  "Complete profile & Upload CV",
                  "Explore your dream jobs",
                  "Apply & get hired",
                ].map((item) => (
                  <button
                    key={item}
                    className="flex w-full items-center justify-between rounded-3xl border border-slate-200 bg-slate-50 px-5 py-4 text-left text-sm text-slate-800 transition hover:border-slate-300 hover:bg-slate-100"
                  >
                    <span>{item}</span>
                    <span className="text-slate-400">→</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>
    </>
  );
};

export default Main;
