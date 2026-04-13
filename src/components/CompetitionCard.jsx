"use client";
import React, { useState, useEffect } from "react";

export default function CompetitionCard({ comp }) {
  const [open, setOpen] = useState(false);
  const [applied, setApplied] = useState(false);
  const [toApply, setToApply] = useState(false);

  useEffect(() => {
    const appliedList = JSON.parse(localStorage.getItem("appliedList") || "[]");
    const toApplyList = JSON.parse(localStorage.getItem("toApplyList") || "[]");

    setApplied(appliedList.includes(comp.id));
    setToApply(toApplyList.includes(comp.id));
  }, [comp.id]);

  const handleCheckboxChange = (type) => {
    const key = type === "applied" ? "appliedList" : "toApplyList";
    const current = JSON.parse(localStorage.getItem(key) || "[]");

    const updated = current.includes(comp.id)
      ? current.filter((id) => id !== comp.id)
      : [...new Set([...current, comp.id])];

    localStorage.setItem(key, JSON.stringify(updated));
    if (type === "applied") setApplied(!applied);
    else setToApply(!toApply);
  };

  const today = new Date();
  const deadline = new Date(comp.deadline);
  const diffDays = Math.ceil(
    (deadline.getTime() - today.getTime()) / (1000 * 60 * 60 * 24)
  );

  const deadlineText =
    diffDays > 1
      ? `${diffDays} days left`
      : diffDays === 1
        ? "Due tomorrow"
        : diffDays === 0
          ? "Due today"
          : "Deadline passed";

  const deadlineColor =
    diffDays < 0
      ? "text-red-500 dark:text-red-400"
      : diffDays <= 3
        ? "text-amber-600 dark:text-amber-400"
        : "text-neutral-500 dark:text-neutral-400";

  return (
    <>
      <div
        onClick={() => setOpen(true)}
        className="bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-lg p-4 flex flex-col justify-between hover:border-neutral-400 dark:hover:border-neutral-600 transition-colors cursor-pointer"
      >
        <div>
          <h2 className="text-sm font-medium text-neutral-900 dark:text-white leading-snug">
            {comp.name}
          </h2>
          <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-0.5">
            {comp.location}
          </p>

          <div className="mt-3 space-y-1 text-xs text-neutral-600 dark:text-neutral-300">
            <div className="flex justify-between">
              <span>Prize</span>
              <span className="font-medium text-neutral-900 dark:text-white">{comp.prize}</span>
            </div>
            <div className="flex justify-between">
              <span>Date</span>
              <span>{comp.date}</span>
            </div>
            <div className="flex justify-between">
              <span>Category</span>
              <span>{comp.category}</span>
            </div>
          </div>
        </div>

        <div className="mt-3 pt-3 border-t border-neutral-100 dark:border-neutral-800 flex items-center justify-between">
          <p className={`${deadlineColor} text-xs`}>
            {deadlineText}
          </p>
          <div className="flex gap-1.5">
            {applied && (
              <span className="text-[10px] px-1.5 py-0.5 rounded bg-neutral-100 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 font-medium">
                Applied
              </span>
            )}
            {toApply && (
              <span className="text-[10px] px-1.5 py-0.5 rounded border border-neutral-300 dark:border-neutral-600 text-neutral-600 dark:text-neutral-300 font-medium">
                To Apply
              </span>
            )}
          </div>
        </div>
      </div>

      {open && (
        <div
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/40 px-4"
          onClick={() => setOpen(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative bg-white dark:bg-neutral-900 rounded-lg w-full max-w-lg p-6 shadow-lg border border-neutral-200 dark:border-neutral-800"
          >
            <button
              className="absolute top-4 right-4 text-neutral-400 hover:text-neutral-700 dark:hover:text-neutral-200 transition-colors"
              onClick={() => setOpen(false)}
            >
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M12 4L4 12M4 4l8 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
              </svg>
            </button>

            <h2 className="text-xl font-semibold text-neutral-900 dark:text-white pr-8">
              {comp.name}
            </h2>
            <p className="text-sm text-neutral-500 dark:text-neutral-400 mt-1">
              {comp.location} &middot; {comp.mode}
            </p>

            <div className="mt-5 space-y-2.5 text-sm text-neutral-700 dark:text-neutral-300">
              <div className="flex justify-between">
                <span className="text-neutral-500 dark:text-neutral-400">Category</span>
                <span>{comp.category}</span>
              </div>
              {comp.focus && (
                <div className="flex justify-between">
                  <span className="text-neutral-500 dark:text-neutral-400">Focus</span>
                  <span>{comp.focus}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span className="text-neutral-500 dark:text-neutral-400">Prize</span>
                <span className="font-medium">{comp.prize}</span>
              </div>

              {comp.prizeDetails?.length > 0 && (
                <ul className="list-disc pl-5 space-y-0.5 text-sm text-neutral-500 dark:text-neutral-400">
                  {comp.prizeDetails.map((p, i) => (
                    <li key={i}>{p}</li>
                  ))}
                </ul>
              )}

              <div className="flex justify-between">
                <span className="text-neutral-500 dark:text-neutral-400">Event Date</span>
                <span>{comp.date}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-neutral-500 dark:text-neutral-400">Deadline</span>
                <span>{comp.deadline}</span>
              </div>
              <p className={`${deadlineColor} text-sm`}>{deadlineText}</p>

              {comp.criteria && (
                <div className="flex justify-between gap-4">
                  <span className="text-neutral-500 dark:text-neutral-400 shrink-0">Criteria</span>
                  <span className="text-right">{comp.criteria}</span>
                </div>
              )}
              {comp.timings && (
                <div className="flex justify-between gap-4">
                  <span className="text-neutral-500 dark:text-neutral-400 shrink-0">Schedule</span>
                  <span className="text-right">{comp.timings}</span>
                </div>
              )}
            </div>

            <div className="mt-5 pt-4 border-t border-neutral-200 dark:border-neutral-800">
              <h3 className="text-xs font-medium uppercase tracking-wider text-neutral-500 dark:text-neutral-400 mb-2">
                Organizer
              </h3>
              <div className="text-sm text-neutral-700 dark:text-neutral-300 space-y-0.5">
                <p>{comp.organizer.name}</p>
                {comp.organizer.institution && (
                  <p className="text-neutral-500 dark:text-neutral-400">{comp.organizer.institution}</p>
                )}
                {comp.organizer.email && (
                  <a
                    href={`mailto:${comp.organizer.email}`}
                    className="text-neutral-900 dark:text-white underline underline-offset-2 hover:no-underline block"
                  >
                    {comp.organizer.email}
                  </a>
                )}
                {comp.organizer.phone && <p>{comp.organizer.phone}</p>}
              </div>
            </div>

            <div className="mt-5 pt-4 border-t border-neutral-200 dark:border-neutral-800 flex flex-wrap justify-between items-center gap-3">
              <div className="flex gap-4 text-sm text-neutral-700 dark:text-neutral-300">
                <label className="flex items-center gap-1.5 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={applied}
                    onChange={() => handleCheckboxChange("applied")}
                    className="accent-neutral-500"
                  />
                  <span>Applied</span>
                </label>

                <label className="flex items-center gap-1.5 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={toApply}
                    onChange={() => handleCheckboxChange("toApply")}
                    className="accent-neutral-500"
                  />
                  <span>To Apply</span>
                </label>
              </div>

              <a
                href={comp.link}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-medium px-4 py-2 border border-neutral-300 dark:border-neutral-600 text-neutral-700 dark:text-neutral-300 rounded-md hover:border-neutral-500 dark:hover:border-neutral-400 hover:text-neutral-900 dark:hover:text-white transition-colors"
              >
                Apply Now
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
