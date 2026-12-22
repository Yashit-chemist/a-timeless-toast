import { useCallback, useEffect, useRef, useState } from "react";
import musicAsset from "@/assets/wedding-music.mp3";

// The couple's own track, looped. With autoStart it begins on load where the browser allows sound,
// otherwise on the visitor's first tap or key press (browsers block sound before that).
export function useAmbientMusic({ autoStart = false }: { autoStart?: boolean } = {}) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [playing, setPlaying] = useState(false);

  const getAudio = useCallback(() => {
    if (!audioRef.current) {
      const audio = new Audio(musicAsset);
      audio.loop = true;
      audio.preload = "auto";
      audio.volume = 0.7;
      audio.addEventListener("play", () => setPlaying(true));
      audio.addEventListener("pause", () => setPlaying(false));
      audioRef.current = audio;
    }
    return audioRef.current;
  }, []);

  const play = useCallback(async () => {
    try {
      await getAudio().play();
      return true;
    } catch {
      return false;
    }
  }, [getAudio]);

  const pause = useCallback(() => audioRef.current?.pause(), []);

  useEffect(() => {
    if (!autoStart) return;
    const events = ["pointerdown", "click", "keydown", "touchend"] as const;
    const stop = () => events.forEach((e) => document.removeEventListener(e, onGesture, true));
    const onGesture = () => {
      void play().then((started) => started && stop());
    };
    events.forEach((e) => document.addEventListener(e, onGesture, true));
    void play().then((started) => started && stop());
    return stop;
  }, [autoStart, play]);

  useEffect(
    () => () => {
      audioRef.current?.pause();
      audioRef.current = null;
    },
    [],
  );

  return { playing, toggle: () => (playing ? pause() : void play()) };
}

export type AmbientMusic = ReturnType<typeof useAmbientMusic>;
