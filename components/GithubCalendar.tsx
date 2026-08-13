"use client";

import GitHubCalendar from "react-github-calendar";

export default function GithubCalendarSection() {
  return (
    <section className="py-20 bg-slate-100 dark:bg-black">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-4xl font-bold text-center text-slate-950 dark:text-white mb-4">
          GitHub Contributions
        </h2>

        <p className="text-center text-slate-600 dark:text-gray-400 mb-10">
          My coding activity and open-source contributions.
        </p>

        <div className="flex justify-center overflow-x-auto rounded-2xl border border-cyan-500/20 bg-white dark:bg-gray-900 p-8">
          <GitHubCalendar
            username="ozoikevictor"
            colorScheme="dark"
            fontSize={14}
          />
        </div>
      </div>
    </section>
  );
}
