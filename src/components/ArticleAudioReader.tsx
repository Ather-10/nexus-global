"use client";

import { useState, useEffect } from "react";

interface AudioReaderProps {
  title: string;
  content: string[];
  onFontSizeChange: (size: "sm" | "base" | "lg") => void;
  fontSize: "sm" | "base" | "lg";
}

export default function ArticleAudioReader({
  title,
  content,
  onFontSizeChange,
  fontSize,
}: AudioReaderProps) {
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [rate, setRate] = useState<number>(1);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    return () => {
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const handlePlayPause = () => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    const synth = window.speechSynthesis;

    if (isSpeaking && !isPaused) {
      synth.pause();
      setIsPaused(true);
      return;
    }

    if (isPaused) {
      synth.resume();
      setIsPaused(false);
      return;
    }

    synth.cancel();
    const utterance = new SpeechSynthesisUtterance(
      `${title}. ${content.join(" ")}`
    );
    utterance.rate = rate;
    utterance.onend = () => {
      setIsSpeaking(false);
      setIsPaused(false);
    };
    synth.speak(utterance);
    setIsSpeaking(true);
    setIsPaused(false);
  };

  const handleStop = () => {
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    setIsSpeaking(false);
    setIsPaused(false);
  };

  const handleShare = async () => {
    if (typeof window !== "undefined") {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="my-6 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-3 dark:border-zinc-800 dark:bg-zinc-900/80">
      {/* Listen Audio Controls */}
      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={handlePlayPause}
          className="inline-flex items-center gap-2 rounded-lg bg-red-600 px-3.5 py-1.5 text-xs font-bold text-white transition hover:bg-red-700"
        >
          <span>{isSpeaking && !isPaused ? "⏸ Pause Audio" : "🔊 Listen to Article"}</span>
        </button>

        {isSpeaking && (
          <button
            type="button"
            onClick={handleStop}
            className="rounded-lg border border-zinc-300 px-2.5 py-1.5 text-xs font-semibold hover:bg-zinc-200 dark:border-zinc-700 dark:hover:bg-zinc-800"
          >
            Stop
          </button>
        )}

        <select
          aria-label="Audio Playback Speed"
          value={rate}
          onChange={(e) => setRate(Number(e.target.value))}
          className="rounded-lg border border-zinc-200 bg-white px-2 py-1.5 text-xs font-semibold dark:border-zinc-700 dark:bg-zinc-950"
        >
          <option value={1}>1.0x</option>
          <option value={1.25}>1.25x</option>
          <option value={1.5}>1.5x</option>
        </select>
      </div>

      {/* Wikipedia-Style Text Size & Share Controls */}
      <div className="flex items-center gap-2">
        <div className="inline-flex items-center rounded-lg border border-zinc-200 bg-white p-0.5 text-xs font-bold dark:border-zinc-700 dark:bg-zinc-950">
          <button
            type="button"
            onClick={() => onFontSizeChange("sm")}
            className={`rounded-md px-2 py-1 ${
              fontSize === "sm" ? "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900" : ""
            }`}
          >
            A-
          </button>
          <button
            type="button"
            onClick={() => onFontSizeChange("base")}
            className={`rounded-md px-2 py-1 ${
              fontSize === "base" ? "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900" : ""
            }`}
          >
            A
          </button>
          <button
            type="button"
            onClick={() => onFontSizeChange("lg")}
            className={`rounded-md px-2 py-1 ${
              fontSize === "lg" ? "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900" : ""
            }`}
          >
            A+
          </button>
        </div>

        <button
          type="button"
          onClick={handleShare}
          className="rounded-lg border border-zinc-200 bg-white px-3 py-1.5 text-xs font-semibold hover:border-red-600 dark:border-zinc-700 dark:bg-zinc-950"
        >
          {copied ? "✓ Link Copied" : "Share"}
        </button>
      </div>
    </div>
  );
}