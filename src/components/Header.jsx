"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const NavLink = ({ href, label }) => (
    <Link
      href={href}
      className="text-neutral-500 dark:text-neutral-400 text-sm font-medium hover:text-neutral-900 dark:hover:text-white transition-colors"
    >
      {label}
    </Link>
  );

  return (
    <header
      className={`sticky top-0 z-50 transition-all border-b ${
        scrolled
          ? "bg-white/80 dark:bg-neutral-950/80 backdrop-blur-sm border-neutral-200 dark:border-neutral-800"
          : "bg-white dark:bg-neutral-950 border-transparent"
      }`}
    >
      <div className="max-w-5xl mx-auto flex justify-between items-center px-6 py-4">
        <Link href="/" className="flex items-center gap-2.5">
          <img
            src="/pitchpost_logo.png"
            alt="PitchPost logo"
            className="h-8 w-8 rounded-md"
          />
          <span className="text-lg font-semibold tracking-tight text-neutral-900 dark:text-white">
            PitchPost
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-8">
          <NavLink href="#upcoming" label="Upcoming" />
          <NavLink href="#past" label="Past" />
          <NavLink href="#map" label="Map" />

          <a
            href="https://forms.gle/Ujare6w8eHNj7K8GA"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-medium px-4 py-2 border border-neutral-300 dark:border-neutral-600 text-neutral-700 dark:text-neutral-300 rounded-md hover:border-neutral-500 dark:hover:border-neutral-400 hover:text-neutral-900 dark:hover:text-white transition-colors"
          >
            Submit
          </a>
        </nav>

        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden text-neutral-600 dark:text-neutral-300"
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      <div
        className={`md:hidden overflow-hidden transition-[max-height] duration-300 ${
          menuOpen ? "max-h-64" : "max-h-0"
        }`}
      >
        <div className="border-t border-neutral-200 dark:border-neutral-800 flex flex-col px-6 py-4 gap-3">
          <Link
            href="#upcoming"
            onClick={() => setMenuOpen(false)}
            className="text-sm text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white transition-colors"
          >
            Upcoming
          </Link>
          <Link
            href="#past"
            onClick={() => setMenuOpen(false)}
            className="text-sm text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white transition-colors"
          >
            Past
          </Link>
          <Link
            href="#map"
            onClick={() => setMenuOpen(false)}
            className="text-sm text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white transition-colors"
          >
            Map
          </Link>
          <a
            href="https://forms.gle/Ujare6w8eHNj7K8GA"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setMenuOpen(false)}
            className="text-sm font-medium mt-1 px-4 py-2 bg-neutral-900 dark:bg-white text-white dark:text-neutral-900 rounded-md text-center hover:bg-neutral-700 dark:hover:bg-neutral-200 transition-colors"
          >
            Submit
          </a>
        </div>
      </div>
    </header>
  );
}
