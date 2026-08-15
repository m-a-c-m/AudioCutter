"use client";

import type { FFmpeg } from "@ffmpeg/ffmpeg";
import { useState, useRef, useCallback, useEffect } from "react";
import {
  FiUpload, FiDownload, FiRefreshCw, FiAlertTriangle, FiScissors,
} from "react-icons/fi";
import { MdAudiotrack } from "react-icons/md";

interface Props { locale?: string; }

interface AudioInfo {
  name: string;
  size: number;
  duration: number;
  ext: string;
}

const REENCODE_CODEC: Record<string, string[]> = {
  mp3: ["-acodec", "libmp3lame", "-q:a", "2"],
  wav: ["-acodec", "pcm_s16le"],
  ogg: ["-acodec", "libvorbis", "-q:a", "5"],
  flac: ["-acodec", "flac"],
  m4a: ["-acodec", "aac", "-b:a", "192k"],
  aac: ["-acodec", "aac", "-b:a", "192k"],
  webm: ["-acodec", "libopus"],
};

function formatBytes(bytes: number): string {
  if (bytes === 0) return "0 B";
  const k = 1024;
  const sizes = ["B", "KB", "MB", "GB"];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return `${parseFloat((bytes / Math.pow(k, i)).toFixed(1))} ${sizes[i]}`;
}

function formatDuration(secs: number): string {
  if (!isFinite(secs) || secs < 0) return "0:00";
  const h = Math.floor(secs / 3600);
  const m = Math.floor((secs % 3600) / 60);
  const s = Math.floor(secs % 60);
  if (h > 0) return `${h}:${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  return `${m}:${String(s).padStart(2, "0")}`;
}

const MIME_MAP: Record<string, string> = {
  mp3: "audio/mpeg", wav: "audio/wav", ogg: "audio/ogg",
  flac: "audio/flac", m4a: "audio/mp4", aac: "audio/aac", webm: "audio/webm",
};

export default function AudioCutter({ locale = "es" }: Props) {
  const isEs = locale === "es";

  const [file, setFile] = useState<File | null>(null);
  const [audioUrl, setAudioUrl] = useState("");
  const [audioInfo, setAudioInfo] = useState<AudioInfo | null>(null);
  const audioUrlRef = useRef("");
  const audioElRef = useRef<HTMLAudioElement>(null);

  const ffmpegRef = useRef<FFmpeg | null>(null);
  const [ffmpegLoaded, setFfmpegLoaded] = useState(false);
  const [processing, setProcessing] = useState(false);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState<string | null>(null);

  const [trimStart, setTrimStart] = useState(0);
  const [trimEnd, setTrimEnd] = useState(0);
  const [trimMode, setTrimMode] = useState<"copy" | "reencode">("copy");

  const [resultUrl, setResultUrl] = useState<string | null>(null);
  const resultUrlRef = useRef<string | null>(null);
  const [resultSize, setResultSize] = useState(0);
  const [resultName, setResultName] = useState("");

  useEffect(() => {
    return () => {
      if (audioUrlRef.current) URL.revokeObjectURL(audioUrlRef.current);
      if (resultUrlRef.current) URL.revokeObjectURL(resultUrlRef.current);
      if (ffmpegRef.current) {
        try { ffmpegRef.current.terminate(); } catch { /* ignore */ }
      }
    };
  }, []);

  const setAudioUrlSafe = (url: string) => {
    if (audioUrlRef.current) URL.revokeObjectURL(audioUrlRef.current);
    audioUrlRef.current = url;
    setAudioUrl(url);
  };

  const setResultUrlSafe = (url: string | null) => {
    if (resultUrlRef.current) URL.revokeObjectURL(resultUrlRef.current);
    resultUrlRef.current = url;
    setResultUrl(url);
  };

  // No hard size cap — the real limit is what the user's own device can
  // process, not an arbitrary number.
  const loadFile = useCallback((f: File) => {
    setError(null);
    setResultUrlSafe(null);
    setResultSize(0);
    setResultName("");

    const url = URL.createObjectURL(f);
    setAudioUrlSafe(url);
    setAudioInfo(null);
    setFile(f);
  }, []);

  // Reads duration off the visible <audio> player itself once its metadata
  // loads — avoids a second, detached probing element and the blob-URL
  // lifetime bugs that come with it (revoking one URL must never affect
  // the other, and off-DOM elements aren't guaranteed to fire promptly).
  const handleLoadedMetadata = useCallback(() => {
    const el = audioElRef.current;
    if (!el || !file) return;
    const ext = (file.name.split(".").pop() || "mp3").toLowerCase();
    setAudioInfo({ name: file.name, size: file.size, duration: el.duration, ext });
    setTrimStart(0);
    setTrimEnd(Math.floor(el.duration));
  }, [file]);

  const handleFileInput = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    if (f) loadFile(f);
    e.target.value = "";
  }, [loadFile]);

  const handleDrop = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    const f = e.dataTransfer.files[0];
    if (f) loadFile(f);
  }, [loadFile]);

  const resetFile = useCallback(() => {
    setFile(null);
    setAudioUrlSafe("");
    setAudioInfo(null);
    setResultUrlSafe(null);
    setError(null);
  }, []);

  const loadFFmpeg = useCallback(async () => {
    if (ffmpegLoaded) return;
    try {
      const { FFmpeg: FFmpegClass } = await import("@ffmpeg/ffmpeg");
      const { toBlobURL } = await import("@ffmpeg/util");
      const ff = new FFmpegClass();
      ff.on("progress", ({ progress: p }: { progress: number }) => {
        setProgress(Math.round(Math.min(p, 1) * 100));
      });
      const base = "https://unpkg.com/@ffmpeg/core@0.12.10/dist/umd";
      await ff.load({
        coreURL: await toBlobURL(`${base}/ffmpeg-core.js`, "text/javascript"),
        wasmURL: await toBlobURL(`${base}/ffmpeg-core.wasm`, "application/wasm"),
      });
      ffmpegRef.current = ff;
      setFfmpegLoaded(true);
    } catch {
      setError(isEs ? "Error al cargar FFmpeg. Comprueba tu conexión a internet." : "Error loading FFmpeg. Check your internet connection.");
      throw new Error("FFmpeg load failed");
    }
  }, [ffmpegLoaded, isEs]);

  const cutAudio = useCallback(async () => {
    if (!file || !audioInfo) return;
    if (trimEnd <= trimStart) {
      setError(isEs ? "El final debe ser posterior al inicio." : "End must be after start.");
      return;
    }

    setError(null);
    setResultUrlSafe(null);
    setProcessing(true);
    setProgress(0);

    try {
      if (!ffmpegLoaded) await loadFFmpeg();
      const ff = ffmpegRef.current!;
      const { fetchFile } = await import("@ffmpeg/util");

      const inputName = `input.${audioInfo.ext}`;
      await ff.writeFile(inputName, await fetchFile(file));

      const outExt = audioInfo.ext in MIME_MAP ? audioInfo.ext : "mp3";
      const outputFile = `output.${outExt}`;
      const codecArgs = trimMode === "copy" ? ["-c", "copy"] : (REENCODE_CODEC[outExt] ?? ["-acodec", "aac", "-b:a", "192k"]);

      const args = [
        "-ss", String(trimStart), "-to", String(trimEnd),
        "-i", inputName,
        ...codecArgs,
        outputFile,
      ];

      await ff.exec(args);

      const data = await ff.readFile(outputFile) as unknown as Uint8Array<ArrayBuffer>;
      const blob = new Blob([data], { type: MIME_MAP[outExt] ?? "audio/mpeg" });
      const url = URL.createObjectURL(blob);
      setResultUrlSafe(url);
      setResultSize(data.byteLength);
      setResultName(`cut_${Date.now()}.${outExt}`);

      try { await ff.deleteFile(inputName); } catch { /* ignore */ }
      try { await ff.deleteFile(outputFile); } catch { /* ignore */ }
    } catch (e) {
      if (e instanceof Error && e.message === "FFmpeg load failed") return;
      console.error("Audio cut error:", e);
      setError(
        isEs
          ? "Error durante el procesamiento. Prueba con el modo preciso o comprueba el formato del archivo."
          : "Processing error. Try precise mode or check the file format."
      );
    } finally {
      setProcessing(false);
    }
  }, [file, audioInfo, trimStart, trimEnd, trimMode, ffmpegLoaded, loadFFmpeg, isEs]);

  const btnToggle = (active: boolean) =>
    `rounded-lg border px-3 py-2 text-sm font-medium transition-colors ${
      active
        ? "border-primary/50 bg-primary/10 text-primary"
        : "border-border/30 bg-surface/60 text-text-muted hover:text-text"
    }`;

  if (!file) {
    return (
      <div className="space-y-4">
        <div
          className="flex min-h-[220px] cursor-pointer flex-col items-center justify-center gap-4 rounded-2xl border-2 border-dashed border-border/40 bg-surface/40 p-10 transition-colors hover:border-primary/50 hover:bg-primary/5"
          onDrop={handleDrop}
          onDragOver={(e) => e.preventDefault()}
          onClick={() => document.getElementById("ac-file-input")?.click()}
        >
          <MdAudiotrack className="text-6xl text-primary/40" />
          <div className="text-center">
            <p className="text-base font-medium text-text-muted">
              {isEs ? "Arrastra tu audio aquí o haz clic para seleccionar" : "Drag your audio here or click to select"}
            </p>
            <p className="mt-1.5 text-sm text-text-muted/50">
              MP3, WAV, OGG, FLAC, M4A, AAC {" · "} {isEs ? "sin límite de tamaño artificial" : "no artificial size limit"}
            </p>
          </div>
          <div className="flex items-center gap-2 rounded-xl border border-primary/30 bg-primary/10 px-5 py-2.5 text-sm font-semibold text-primary">
            <FiUpload className="text-base" />
            {isEs ? "Seleccionar audio" : "Select audio"}
          </div>
          <input id="ac-file-input" type="file" accept="audio/*" className="hidden" onChange={handleFileInput} />
        </div>
        {error && (
          <div className="flex items-center gap-2 rounded-xl bg-red-500/10 px-4 py-3 text-sm text-red-400">
            <FiAlertTriangle className="shrink-0" />
            {error}
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="space-y-5">
      {/* Info + player */}
      <div className="flex flex-col gap-4 rounded-xl border border-border/20 bg-surface/30 p-4">
        <audio ref={audioElRef} src={audioUrl} controls onLoadedMetadata={handleLoadedMetadata} className="w-full" />
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          {audioInfo && (
            <div className="min-w-0">
              <p className="truncate font-semibold text-white">{audioInfo.name}</p>
              <p className="mt-1 text-sm text-text-muted">
                {formatDuration(audioInfo.duration)} · {formatBytes(audioInfo.size)} · {audioInfo.ext.toUpperCase()}
              </p>
            </div>
          )}
          <button
            onClick={resetFile}
            className="inline-flex w-fit shrink-0 items-center gap-2 rounded-xl border border-border/30 bg-surface/60 px-4 py-2 text-sm text-text-muted transition-colors hover:border-border/60 hover:text-text"
          >
            <FiRefreshCw className="text-sm" />
            {isEs ? "Cambiar audio" : "Change audio"}
          </button>
        </div>
      </div>

      {/* Trim controls */}
      <div className="space-y-5 rounded-xl border border-border/20 bg-surface/30 p-5">
        {audioInfo && (
          <div className="space-y-2">
            <div className="flex justify-between text-xs text-text-muted">
              <span>{isEs ? "Inicio" : "Start"}: {formatDuration(trimStart)}</span>
              <span>{isEs ? "Fin" : "End"}: {formatDuration(trimEnd)}</span>
            </div>
            <div className="space-y-1.5">
              <label className="text-xs text-text-muted/70">{isEs ? "Posición de inicio" : "Start position"}</label>
              <input
                type="range" min="0" max={audioInfo.duration} step="0.1" value={trimStart}
                onChange={(e) => setTrimStart(Math.min(parseFloat(e.target.value), trimEnd - 0.1))}
                className="w-full accent-primary"
              />
              <label className="text-xs text-text-muted/70">{isEs ? "Posición de fin" : "End position"}</label>
              <input
                type="range" min="0" max={audioInfo.duration} step="0.1" value={trimEnd}
                onChange={(e) => setTrimEnd(Math.max(parseFloat(e.target.value), trimStart + 0.1))}
                className="w-full accent-primary"
              />
            </div>
            <div className="flex gap-4">
              <div className="flex-1">
                <label className="mb-1 block text-xs text-text-muted">{isEs ? "Inicio (s)" : "Start (s)"}</label>
                <input
                  type="number" min="0" max={audioInfo.duration} step="0.1" value={trimStart}
                  onChange={(e) => setTrimStart(parseFloat(e.target.value) || 0)}
                  className="w-full rounded-lg border border-border/30 bg-surface/60 px-3 py-2 text-sm text-text"
                />
              </div>
              <div className="flex-1">
                <label className="mb-1 block text-xs text-text-muted">{isEs ? "Fin (s)" : "End (s)"}</label>
                <input
                  type="number" min="0" max={audioInfo.duration} step="0.1" value={trimEnd}
                  onChange={(e) => setTrimEnd(parseFloat(e.target.value) || 0)}
                  className="w-full rounded-lg border border-border/30 bg-surface/60 px-3 py-2 text-sm text-text"
                />
              </div>
            </div>
            <p className="text-xs text-text-muted/60">
              {isEs ? "Duración del recorte:" : "Trimmed duration:"}{" "}
              <span className="text-primary">{formatDuration(Math.max(0, trimEnd - trimStart))}</span>
            </p>
          </div>
        )}

        <div>
          <label className="mb-2 block text-sm font-medium text-text-muted">{isEs ? "Modo de corte" : "Cut mode"}</label>
          <div className="flex flex-wrap gap-2">
            {(["copy", "reencode"] as const).map((m) => (
              <button key={m} onClick={() => setTrimMode(m)} className={btnToggle(trimMode === m)}>
                {m === "copy"
                  ? (isEs ? "Rápido (copia)" : "Fast (copy)")
                  : (isEs ? "Preciso (re-encode)" : "Precise (re-encode)")}
              </button>
            ))}
          </div>
          <p className="mt-2 text-xs text-text-muted/50">
            {trimMode === "copy"
              ? (isEs ? "Sin re-encode: más rápido, el corte puede variar ligeramente." : "No re-encode: faster, the cut may vary slightly.")
              : (isEs ? "Re-encode: corte exacto al segundo, un poco más lento." : "Re-encode: exact cut to the second, a bit slower.")}
          </p>
        </div>

        <button
          onClick={cutAudio}
          disabled={processing}
          className="flex w-full items-center justify-center gap-2 rounded-xl border border-primary/30 bg-primary/10 px-4 py-3 text-sm font-semibold text-primary transition-colors hover:bg-primary/20 disabled:opacity-50"
        >
          {processing ? (
            <>{isEs ? `Procesando… ${progress}%` : `Processing… ${progress}%`}</>
          ) : (
            <><FiScissors /> {isEs ? "Cortar audio" : "Cut audio"}</>
          )}
        </button>

        {error && (
          <div className="flex items-center gap-2 rounded-xl bg-red-500/10 px-4 py-3 text-sm text-red-400">
            <FiAlertTriangle className="shrink-0" />
            {error}
          </div>
        )}
      </div>

      {/* Result */}
      {resultUrl && (
        <div className="space-y-3 rounded-xl border border-primary/30 bg-primary/5 p-5">
          <p className="text-sm font-semibold text-primary">{isEs ? "Listo" : "Done"}</p>
          <audio src={resultUrl} controls className="w-full" />
          <div className="flex items-center justify-between">
            <p className="text-xs text-text-muted">{formatBytes(resultSize)}</p>
            <a
              href={resultUrl}
              download={resultName}
              className="flex items-center gap-2 rounded-xl border border-primary/30 bg-primary/10 px-4 py-2 text-sm font-semibold text-primary transition-colors hover:bg-primary/20"
            >
              <FiDownload /> {isEs ? "Descargar" : "Download"}
            </a>
          </div>
        </div>
      )}
    </div>
  );
}
