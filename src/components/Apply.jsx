import React, { useState } from "react";

const jobsData = [
  {
    id: 1,
    company: "Slack",
    icon: "📱",
    bgColor: "bg-slate-900",
    badgeColor: "bg-orange-100",
    badgeText: "Full-time",
    badgeTextColor: "text-orange-600",
    title: "Product Designer",
    description:
      "Lorem ipsum dolor sit, amet consectetur adipiscing elit. sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
  },
  {
    id: 2,
    company: "Dribbble",
    icon: "🎨",
    bgColor: "bg-pink-100",
    badgeColor: "bg-pink-100",
    badgeText: "Part-time",
    badgeTextColor: "text-pink-600",
    title: "UI/UX Designer",
    description:
      "Lorem ipsum dolor sit, amet consectetur adipiscing elit. sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
  },
  {
    id: 3,
    company: "Upwork",
    icon: "💼",
    bgColor: "bg-green-100",
    badgeColor: "bg-green-100",
    badgeText: "Full-time",
    badgeTextColor: "text-green-600",
    title: "Marketing Manager",
    description:
      "Lorem ipsum dolor sit, amet consectetur adipiscing elit. sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
  },
  {
    id: 4,
    company: "Behance",
    icon: "🔵",
    bgColor: "bg-blue-100",
    badgeColor: "bg-blue-100",
    badgeText: "Full-time",
    badgeTextColor: "text-blue-600",
    title: "Social Media Manager",
    description:
      "Lorem ipsum dolor sit, amet consectetur adipiscing elit. sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
  },
  {
    id: 5,
    company: "Figma",
    icon: "🎯",
    bgColor: "bg-green-900",
    badgeColor: "bg-green-100",
    badgeText: "Part-time",
    badgeTextColor: "text-green-600",
    title: "Software Tester",
    description:
      "Lorem ipsum dolor sit, amet consectetur adipiscing elit. sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
  },
  {
    id: 6,
    company: "Webflow",
    icon: "🌐",
    bgColor: "bg-indigo-100",
    badgeColor: "bg-indigo-100",
    badgeText: "Full-time",
    badgeTextColor: "text-indigo-600",
    title: "Website developer",
    description:
      "Lorem ipsum dolor sit, amet consectetur adipiscing elit. sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
  },
  {
    id: 7,
    company: "Skype",
    icon: "💬",
    bgColor: "bg-cyan-100",
    badgeColor: "bg-cyan-100",
    badgeText: "Full-time",
    badgeTextColor: "text-cyan-600",
    title: "User Experience designer",
    description:
      "Lorem ipsum dolor sit, amet consectetur adipiscing elit. sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
  },
  {
    id: 8,
    company: "Frame",
    icon: "📧",
    bgColor: "bg-blue-600",
    badgeColor: "bg-blue-100",
    badgeText: "Full-time",
    badgeTextColor: "text-blue-600",
    title: "Senior Manager",
    description:
      "Lorem ipsum dolor sit, amet consectetur adipiscing elit. sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
  },
];

const JobCard = ({ job }) => {
  const [isApplied, setIsApplied] = useState(false);
  const [isFavorite, setIsFavorite] = useState(false);

  return (
    <div className="rounded-2xl bg-white p-6 shadow-lg shadow-slate-950/10 ring-1 ring-slate-900/5 transition hover:shadow-xl hover:shadow-slate-950/15">
      <div className="mb-4 flex items-start justify-between">
        <div
          className={`${job.bgColor} inline-flex h-12 w-12 items-center justify-center rounded-2xl text-2xl shadow-sm`}
        >
          {job.icon}
        </div>
        <button
          onClick={() => setIsFavorite(!isFavorite)}
          className="text-lg transition"
        >
          {isFavorite ? "⭐" : "☆"}
        </button>
      </div>

      <div className="mb-3 flex items-center gap-2">
        <h3 className="font-semibold text-slate-950">{job.company}</h3>
        <span
          className={`rounded-full px-3 py-1 text-xs font-medium ${job.badgeColor} ${job.badgeTextColor}`}
        >
          {job.badgeText}
        </span>
      </div>

      <h2 className="mb-3 text-lg font-semibold text-slate-950">{job.title}</h2>
      <p className="mb-6 text-sm leading-6 text-slate-600">{job.description}</p>

      <div className="flex items-center justify-between gap-3">
        <button
          onClick={() => setIsApplied(!isApplied)}
          className={`rounded-full px-6 py-2 text-sm font-semibold transition ${
            isApplied
              ? "bg-orange-500 text-white hover:bg-orange-600"
              : "border border-slate-300 text-slate-950 hover:border-slate-400"
          }`}
        >
          {isApplied ? "Applied" : "Apply"}
        </button>
        <span className="text-sm text-slate-500">🕐 Save Recently</span>
      </div>
    </div>
  );
};

const Apply = () => {
  return (
    <section className="bg-slate-100 px-6 py-16 text-slate-950 sm:px-10 lg:px-16">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 text-center">
          <h2 className="text-3xl font-semibold sm:text-4xl">
            Explore Featured Jobs
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-sm text-slate-600 sm:text-base">
            Explore all the jobs by category and find your perfect and suitable
            jobs
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {jobsData.map((job) => (
            <JobCard key={job.id} job={job} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Apply;
