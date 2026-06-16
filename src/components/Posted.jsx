import React from "react";

const companiesData = [
  { name: "Google", icon: "🔍", jobs: 30 },
  { name: "Apple", icon: "🍎", jobs: 22 },
  { name: "Microsoft", icon: "🟦", jobs: 39 },
  { name: "Intercom", icon: "💬", jobs: 12 },
  { name: "Behance", icon: "🎨", jobs: 18 },
  { name: "Dribbble", icon: "🎯", jobs: 30 },
];

const Posted = () => {
  return (
    <section className="bg-white px-6 py-16 text-slate-950 sm:px-10 lg:px-16">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 grid gap-12 lg:grid-cols-[1fr_1fr] lg:items-start">
          <div>
            <h2 className="mb-6 text-4xl font-semibold leading-tight">
              Jobs posted by the world best companies
            </h2>
            <p className="mb-4 text-sm text-slate-600 sm:text-base leading-7">
              Find your dream job very easily here by searching the job name. We
              are providing high demands job for all the job seekers
            </p>
            <p className="mb-8 text-sm text-slate-600 leading-7">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut et
              massa mi. Aliquam in hendrerit purus. Pellentesque sit amet neque
              ac, Pellentesque at iaculis odio et, molestie malesuada. Ut
              dignissim semper tortor, sodales, sed luctus turpis in molestie
              sed. Vestibulum suscipit ornare sem, non suscipit magna. Quisque
              sagittis orci ut diam condimentum, vel euismod.
            </p>
            <button className="rounded-lg bg-green-500 px-6 py-3 text-sm font-semibold text-white transition hover:bg-green-600">
              Post Job
            </button>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3">
            {companiesData.map((company) => (
              <div
                key={company.name}
                className="rounded-2xl border border-slate-200 bg-slate-50 p-6 text-center shadow-sm transition hover:shadow-md hover:border-slate-300"
              >
                <div className="mb-4 inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-white text-4xl shadow-sm">
                  {company.icon}
                </div>
                <h3 className="font-semibold text-slate-950">{company.name}</h3>
                <p className="mt-2 text-sm text-slate-500">
                  {company.jobs} Jobs
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Posted;
