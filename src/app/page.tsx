"use client";

import React, { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import CompetitionCard from "../components/CompetitionCard";
import competitionsData from "../../public/competitions.json";
import Header from "../components/Header";
import Footer from "../components/Footer";
import AdBanner from "../components/AdBanner";

const MapView = dynamic(() => import("../components/MapView"), { ssr: false });

interface Competition {
  id: number;
  name: string;
  category: "High School" | "College" | "Corporate" | "Open";
  focus?: string;
  region?: string;
  date: string;
  deadline: string;
  prize: string;
  prizeDetails?: string[];
  location: string;
  mode: "In Person" | "Virtual" | "Hybrid";
  criteria?: string;
  timings?: string;
  link: string;
  coordinates?: [number, number];
  status: "upcoming" | "past";
  organizer: {
    name: string;
    phone?: string;
    email?: string;
    institution?: string;
  };
}

const parseDate = (dateStr: string) => {
  if (!dateStr) return new Date("1970-01-01");
  const parts = dateStr.includes("/") ? dateStr.split("/") : dateStr.split("-");
  if (parts.length === 3) {
    if (dateStr.includes("/"))
      return new Date(+parts[2], +parts[0] - 1, +parts[1]);
    return new Date(+parts[0], +parts[1] - 1, +parts[2]);
  }
  return new Date(dateStr);
};

export default function HomePage() {
  const [competitions, setCompetitions] = useState<Competition[]>([]);
  const [showMyComps, setShowMyComps] = useState(false);
  const [filter, setFilter] = useState("all");
  const [dateFilter, setDateFilter] = useState("all");

  const [appliedList, setAppliedList] = useState<number[]>([]);
  const [toApplyList, setToApplyList] = useState<number[]>([]);

  useEffect(() => {
    setCompetitions(competitionsData as Competition[]);
    if (typeof window !== "undefined") {
      setAppliedList(JSON.parse(localStorage.getItem("appliedList") || "[]"));
      setToApplyList(JSON.parse(localStorage.getItem("toApplyList") || "[]"));
    }
  }, []);

  const today = new Date();

  const filterByDate = (dateStr: string) => {
    const date = parseDate(dateStr);
    const now = new Date();
    const month = now.getMonth();
    const year = now.getFullYear();

    switch (dateFilter) {
      case "thisMonth":
        return date.getMonth() === month && date.getFullYear() === year;
      case "nextMonth":
        return date.getMonth() === month + 1 && date.getFullYear() === year;
      case "thisYear":
        return date.getFullYear() === year;
      default:
        return true;
    }
  };

  const upcomingActive = competitions.filter((c) => {
    const dateOk = parseDate(c.deadline) >= today && parseDate(c.date) >= today;
    const matchesFilter =
      (filter === "all" ||
        c.category === filter ||
        c.mode === filter ||
        c.region === filter) &&
      filterByDate(c.date);
    return dateOk && matchesFilter;
  });

  const upcomingClosed = competitions.filter((c) => {
    const dateOk = parseDate(c.deadline) < today && parseDate(c.date) >= today;
    const matchesFilter =
      (filter === "all" ||
        c.category === filter ||
        c.mode === filter ||
        c.region === filter) &&
      filterByDate(c.date);
    return dateOk && matchesFilter;
  });

  const past = competitions.filter((c) => parseDate(c.date) < today);

  const filterByUser = (list: Competition[]) =>
    showMyComps
      ? list.filter(
          (c) => appliedList.includes(c.id) || toApplyList.includes(c.id)
        )
      : list;

  return (
    <>
      <Header />
      <main className="max-w-5xl mx-auto px-6 py-12 space-y-14">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-semibold tracking-tight text-neutral-900 dark:text-white">
              Pitch Competitions
            </h1>
            <p className="mt-1 text-sm text-neutral-500 dark:text-neutral-400">
              Browse and track upcoming competitions
            </p>
          </div>

          <div className="flex flex-wrap gap-2 items-center">
            <button
              onClick={() => setShowMyComps(!showMyComps)}
              className={`text-sm px-3.5 py-1.5 rounded-md border transition-colors ${
                showMyComps
                  ? "bg-neutral-100 dark:bg-neutral-800 text-neutral-900 dark:text-white border-neutral-300 dark:border-neutral-600"
                  : "bg-white dark:bg-neutral-900 text-neutral-700 dark:text-neutral-300 border-neutral-200 dark:border-neutral-700 hover:border-neutral-400 dark:hover:border-neutral-500"
              }`}
            >
              {showMyComps ? "Show All" : "My Competitions"}
            </button>

            <select
              onChange={(e) => setFilter(e.target.value)}
              value={filter}
              className="text-sm bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-700 px-3 py-1.5 rounded-md text-neutral-700 dark:text-neutral-300 focus:outline-none focus:border-neutral-400 dark:focus:border-neutral-500"
            >
              <option value="all">All</option>
              <option value="College">College</option>
              <option value="Corporate">Corporate</option>
              <option value="Open">Open</option>
              <option value="Virtual">Virtual</option>
              <option value="In Person">In Person</option>
              <option value="Hybrid">Hybrid</option>
            </select>

            <select
              onChange={(e) => setDateFilter(e.target.value)}
              value={dateFilter}
              className="text-sm bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-700 px-3 py-1.5 rounded-md text-neutral-700 dark:text-neutral-300 focus:outline-none focus:border-neutral-400 dark:focus:border-neutral-500"
            >
              <option value="all">All Dates</option>
              <option value="thisMonth">This Month</option>
              <option value="nextMonth">Next Month</option>
              <option value="thisYear">This Year</option>
            </select>
          </div>
        </div>

        {[
          {
            id: "upcoming",
            title: "Open",
            subtitle: "Accepting applications",
            data: filterByUser(upcomingActive),
          },
          {
            id: "upcoming-closed",
            title: "Deadline Passed",
            subtitle: "Applications closed, event upcoming",
            data: filterByUser(upcomingClosed),
          },
          {
            id: "past",
            title: "Past",
            subtitle: "Completed competitions",
            data: filterByUser(past),
          },
        ].map(({ id, title, subtitle, data }) => (
          <section key={id} id={id}>
            <div className="mb-4">
              <h2 className="text-lg font-medium text-neutral-900 dark:text-white">
                {title}
              </h2>
              <p className="text-sm text-neutral-500 dark:text-neutral-400">
                {subtitle}
              </p>
            </div>

            <div
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 overflow-y-auto pr-1"
              style={{ maxHeight: "550px" }}
            >
              {data.length > 0 ? (
                data.map((comp) => <CompetitionCard key={comp.id} comp={comp} />)
              ) : (
                <p className="text-sm text-neutral-400 dark:text-neutral-500 py-8">
                  No competitions found.
                </p>
              )}
            </div>
          </section>
        ))}

        <section id="map">
          <div className="mb-4">
            <h2 className="text-lg font-medium text-neutral-900 dark:text-white">
              Map
            </h2>
            <p className="text-sm text-neutral-500 dark:text-neutral-400">
              Find competitions near you
            </p>
          </div>
          <MapView competitions={competitions} />
        </section>
      </main>

      <AdBanner />
      <Footer />
    </>
  );
}
