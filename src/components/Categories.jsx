import React from "react";

const categoriesData = [
  { icon: "📊", title: "Accounting", jobs: 12 },
  { icon: "🎨", title: "Creative", jobs: 30 },
  { icon: "💻", title: "Development", jobs: 22 },
  { icon: "📈", title: "Marketing", jobs: 39 },
  { icon: "⚖️", title: "Legal", jobs: 100 },
  { icon: "✈️", title: "Commercial", jobs: 39 },
  { icon: "🩺", title: "Medicine", jobs: 12 },
  { icon: "🏋️", title: "Fitness", jobs: 30 },
];

const Categories = () => {
  return (
    <section className="bg-slate-100 px-6 py-16 text-slate-950 sm:px-10 lg:px-16">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 text-center">
          <h2 className="text-3xl font-semibold sm:text-4xl">
            Search desired job by Catagories
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-sm text-slate-600 sm:text-base">
            Find your dream job very easily here by searching the job name. We
            are providing high demands job for all the job seekers.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {categoriesData.map((category) => (
            <div
              key={category.title}
              className="rounded-3xl bg-white px-6 py-8 shadow-lg shadow-slate-950/10 ring-1 ring-slate-900/5 transition hover:-translate-y-1 hover:shadow-xl hover:shadow-slate-950/15"
            >
              <div className="mb-6 inline-flex h-14 w-14 items-center justify-center rounded-3xl bg-slate-950/5 text-2xl shadow-sm">
                {category.icon}
              </div>
              <h3 className="mb-3 text-lg font-semibold">{category.title}</h3>
              <p className="text-sm text-slate-500">{category.jobs} Jobs</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Categories;
