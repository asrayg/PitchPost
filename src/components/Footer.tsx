"use client";
import confetti from "canvas-confetti";
import { useState } from "react";
import { supabase } from "../utils/supabaseClient";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<
    "idle" | "loading" | "success" | "error"
  >("idle");

  const isValidEmail = (email: string) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isValidEmail(email)) {
      setStatus("error");
      return;
    }

    setStatus("loading");
    const { error } = await supabase
      .from("email_subscribers")
      .insert([{ email }]);

    if (error) {
      console.error(error);
      setStatus("error");
    } else {
      setStatus("success");
      setEmail("");

      confetti({
        particleCount: 80,
        spread: 60,
        origin: { y: 0.8 },
        colors: ["#171717", "#737373", "#a3a3a3"],
      });
    }
  };

  return (
    <footer className="border-t border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-950 py-12 px-6">
      <div className="max-w-md mx-auto text-center space-y-5">
        <h3 className="text-sm font-medium uppercase tracking-wider text-neutral-900 dark:text-white">
          Stay Updated
        </h3>
        <p className="text-sm text-neutral-500 dark:text-neutral-400">
          Get notified about upcoming pitch competitions.
        </p>

        <form
          onSubmit={handleSubscribe}
          className="flex gap-2"
        >
          <input
            type="email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              setStatus("idle");
            }}
            placeholder="you@email.com"
            required
            className={`flex-1 text-sm px-3 py-2 border rounded-md bg-white dark:bg-neutral-900 text-neutral-900 dark:text-white focus:outline-none focus:border-neutral-400 dark:focus:border-neutral-500 ${
              status === "error"
                ? "border-red-400"
                : "border-neutral-200 dark:border-neutral-700"
            }`}
          />
          <button
            type="submit"
            disabled={status === "loading"}
            className="text-sm font-medium px-4 py-2 border border-neutral-300 dark:border-neutral-600 text-neutral-700 dark:text-neutral-300 rounded-md hover:border-neutral-500 dark:hover:border-neutral-400 hover:text-neutral-900 dark:hover:text-white transition-colors disabled:opacity-50"
          >
            {status === "loading"
              ? "..."
              : status === "success"
                ? "Done"
                : "Subscribe"}
          </button>
        </form>

        {status === "error" && (
          <p className="text-red-500 text-xs">
            Please enter a valid email address.
          </p>
        )}
      </div>

      <div className="max-w-5xl mx-auto mt-10 pt-6 border-t border-neutral-200 dark:border-neutral-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-neutral-500 dark:text-neutral-400">
        <p>
          &copy; 2025 PitchPost &middot; Made by{" "}
          <a
            href="https://asraygopa.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-neutral-700 dark:text-neutral-300 underline underline-offset-2 hover:no-underline"
          >
            Asray Gopa
          </a>
        </p>

        <div className="flex items-center gap-4">
          <a
            href="mailto:asray@scalar.news"
            className="hover:text-neutral-700 dark:hover:text-neutral-300 transition-colors"
          >
            Contact
          </a>
          <a
            href="https://account.venmo.com/u/asray-gopa"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-neutral-700 dark:hover:text-neutral-300 transition-colors"
          >
            Support
          </a>
        </div>
      </div>
    </footer>
  );
}
