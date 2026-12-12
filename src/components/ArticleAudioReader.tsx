"use client";

import { useState, useEffect, useRef } from "react";

interface ArticleAudioReaderProps {
  title?: string;
  paragraphs?: string[];
  content?: string[];
  text?: string;
  fontSize?: "sm" | "base" | "lg";
  onFontSizeChange?: (scale: "sm" | "base" | "lg") => void;
  onFontScaleChange?: (scale: "sm" | "base" | "lg") => void;
}

export default function ArticleAudioReader({
  title = "",
  paragraphs,
  content,
  text,
  fontSize = "base",
  onFontSizeChange,
  onFontScaleChange,
}: ArticleAudioReaderProps) {
  const [status, setStatus] = useState<"idle" | "playing" | "paused">("idle");
  const [rate, setRate] = useState<number>(1);
  const [localFontSize, setLocalFontSize] = useState<"sm" | "base" | "lg">(
    fontSize
  );
  const [copied, setCopied] = useState<boolean>(false);

  const activeFontSize = onFontSizeChange ? fontSize : localFontSize;

  const queueRef = useRef<string[]>([]);
  const indexRef = useRef<number>(0);
  const activeRef = useRef<boolean>(false);

  useEffect(() => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    window.speechSynthesis.getVoices();
    const handleVoices = () => window.speechSynthesis.getVoices();
    window.speechSynthesis.addEventListener("voiceschanged", handleVoices);

    return () => {
      activeRef.current = false;
      window.speechSynthesis.cancel();
      window.speechSynthesis.removeEventListener("voiceschanged", handleVoices);
    };
  }, []);

  const buildChunks = (): string[] => {
    const bodyChunks = Array.isArray(paragraphs)
      ? paragraphs
      : Array.isArray(content)
      ? content
      : typeof text === "string"
      ? text.split(/\n+/)
      : [];

    return [title, ...bodyChunks]
      .map((item) => (typeof item === "string" ? item.trim() : ""))
      .filter(Boolean);
  };

  const speakNextChunk = (speechRate: number) => {
    if (!activeRef.current) return;
    if (indexRef.current >= queueRef.current.length) {
      activeRef.current = false;
      setStatus("idle");
      return;
    }

    const utterance = new SpeechSynthesisUtterance(
      queueRef.current[indexRef.current]
    );
    utterance.lang = "en-US";
    utterance.rate = speechRate;

    const voices = window.speechSynthesis.getVoices();
    const englishVoice =
      voices.find((v) => v.lang.startsWith("en") && v.localService) ||
      voices.find((v) => v.lang.startsWith("en"));
    if (englishVoice) {
      utterance.voice = englishVoice;
    }

    utterance.onend = () => {
      if (!activeRef.current) return;
      indexRef.current += 1;
      speakNextChunk(speechRate);
    };

    utterance.onerror = () => {
      activeRef.current = false;
      setStatus("idle");
    };

    window.speechSynthesis.speak(utterance);
  };

  const handlePlayPause = () => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;

    if (status === "playing") {
      window.speechSynthesis.pause();
      setStatus("paused");
      return;
    }

    if (status === "paused") {
      window.speechSynthesis.resume();
      setStatus("playing");
      return;
    }

    const chunks = buildChunks();
    if (chunks.length === 0) return;

    window.speechSynthesis.cancel();
    queueRef.current = chunks;
    indexRef.current = 0;
    activeRef.current = true;
    setStatus("playing");
    speakNextChunk(rate);
  };

  const handleStop = () => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    activeRef.current = false;
    window.speechSynthesis.cancel();
    indexRef.current = 0;
    setStatus("idle");
  };

  const handleRateChange = (newRate: number) => {
    setRate(newRate);
    if (status === "playing") {
      window.speechSynthesis.cancel();
      speakNextChunk(newRate);
    }
  };

  const updateFont = (size: "sm" | "base" | "lg") => {
    setLocalFontSize(size);
    onFontSizeChange?.(size);
    onFontScaleChange?.(size);
  };

  const handleShare = async () => {
    const url = window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({ title, url });
        return;
      } catch {
        // Fallback to clipboard copy
      }
    }
    await navigator.clipboard.writeText(url);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="my-5 flex flex-wrap items-center gap-2 rounded-xl border border-zinc-200 bg-zinc-50 p-2.5 dark:border-zinc-800 dark:bg-zinc-900/60">
      <button
        type="button"
        onClick={handlePlayPause}
        className="inline-flex items-center gap-1.5 rounded-lg bg-red-600 px-3 py-1.5 text-xs font-bold text-white transition hover:bg-red-700"
      >
        <span>
          {status === "playing"
            ? "❚❚ Pause Audio"
            : status === "paused"
            ? "▶ Resume Audio"
            : "▶ Listen to Article"}
        </span>
      </button>

      {status !== "idle" && (
        <button
          type="button"
          onClick={handleStop}
          className="rounded-lg border border-zinc-300 bg-white px-2.5 py-1.5 text-xs font-bold text-zinc-700 hover:bg-zinc-100 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-200"
        >
          Stop
        </button>
      )}

      <select
        value={rate}
        onChange={(e) => handleRateChange(Number(e.target.value))}
        aria-label="Playback speed"
        className="rounded-lg border border-zinc-300 bg-white px-2 py-1.5 text-xs font-bold text-zinc-700 outline-none dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-200"
      >
        <option value={0.85}>0.85x</option>
        <option value={1}>1.0x</option>
        <option value={1.25}>1.25x</option>
        <option value={1.5}>1.5x</option>
      </select>

      <div className="flex items-center overflow-hidden rounded-lg border border-zinc-300 bg-white dark:border-zinc-700 dark:bg-zinc-800">
        {(["sm", "base", "lg"] as const).map((sz, i) => (
          <button
            key={sz}
            type="button"
            onClick={() => updateFont(sz)}
            className={`px-2 py-1.5 text-xs font-bold ${
              activeFontSize === sz
                ? "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900"
                : "text-zinc-600 dark:text-zinc-300"
            }`}
          >
            {i === 0 ? "A-" : i === 1 ? "A" : "A+"}
          </button>
        ))}
      </div>

      <button
        type="button"
        onClick={handleShare}
        className="rounded-lg border border-zinc-300 bg-white px-2.5 py-1.5 text-xs font-bold text-zinc-700 hover:border-red-600 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-200"
      >
        {copied ? "✓ Copied" : "Share"}
      </button>
    </div>
  );
}