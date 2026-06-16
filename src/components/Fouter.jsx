import React, { useState } from "react";

const Fouter = () => {
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");

  return (
    <footer className="bg-[#392cb8] px-6 py-16 text-white sm:px-10 lg:px-16">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-12 mb-12 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="mb-6 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-white/15 text-lg font-bold shadow-sm ring-1 ring-white/10">
                M
              </div>
              <span className="text-lg font-semibold tracking-[0.08em]">
                Masterjobs
              </span>
            </div>
            <p className="max-w-xs text-sm leading-7 text-slate-200">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua.
            </p>
          </div>

          <div>
            <h3 className="mb-6 text-lg font-semibold">Quick link</h3>
            <ul className="space-y-3">
              <li>
                <a
                  href="#"
                  className="text-sm text-slate-200 transition hover:text-white"
                >
                  Category
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-sm text-slate-200 transition hover:text-white"
                >
                  Companies
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-sm text-slate-200 transition hover:text-white"
                >
                  Latest Job
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-sm text-slate-200 transition hover:text-white"
                >
                  Post a Job
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="mb-6 text-lg font-semibold">Contact us</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <span className="mt-1">📞</span>
                <a
                  href="tel:+1-2035550104"
                  className="text-sm text-slate-200 transition hover:text-white"
                >
                  (203) 555-0104
                </a>
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-1">✉️</span>
                <a
                  href="mailto:hello@reallygreatsite.com"
                  className="text-sm text-slate-200 transition hover:text-white"
                >
                  hello@reallygreatsite.com
                </a>
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-1">📍</span>
                <span className="text-sm text-slate-200">
                  2715 Ash Dr. San Jose, South Dakota 83475
                </span>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="mb-6 text-lg font-semibold">Subscribe</h3>
            <div className="space-y-3">
              <input
                type="text"
                placeholder="Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full rounded-lg border border-white/15 bg-white/10 px-4 py-2.5 text-sm text-white placeholder:text-slate-300 focus:border-white/30 focus:outline-none transition"
              />
              <input
                type="email"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-lg border border-white/15 bg-white/10 px-4 py-2.5 text-sm text-white placeholder:text-slate-300 focus:border-white/30 focus:outline-none transition"
              />
              <button className="w-full rounded-lg bg-[#ff6a24] px-4 py-2.5 text-sm font-semibold text-white shadow-md shadow-orange-500/20 transition hover:bg-[#ff7d3f]">
                Subscribe
              </button>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-slate-200">
            © 2024 KportuI • All rights Reserved
          </p>
          <div className="flex items-center gap-4">
            <a href="#" className="text-white/60 transition hover:text-white">
              🌐
            </a>
            <a href="#" className="text-white/60 transition hover:text-white">
              𝕏
            </a>
            <a href="#" className="text-white/60 transition hover:text-white">
              📷
            </a>
            <a href="#" className="text-white/60 transition hover:text-white">
              in
            </a>
            <a href="#" className="text-white/60 transition hover:text-white">
              f
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Fouter;
