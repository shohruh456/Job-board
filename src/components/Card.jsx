import React from "react";

const Card = ({ icon, title, jobs }) => {
  return (
    <div className="rounded-3xl bg-white/95 px-6 py-8 text-slate-950 shadow-lg shadow-slate-950/10 ring-1 ring-slate-900/5 transition hover:-translate-y-1 hover:shadow-xl hover:shadow-slate-950/15">
      <div className="mb-6 inline-flex h-14 w-14 items-center justify-center rounded-3xl bg-slate-950/5 text-2xl shadow-sm">
        {icon}
      </div>
      <h3 className="mb-3 text-lg font-semibold">{title}</h3>
      <p className="text-sm text-slate-500">{jobs} Jobs</p>
    </div>
  );
};

export default Card;
