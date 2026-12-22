import { Music, Pause, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { AmbientMusic } from "@/hooks/use-ambient-music";

type Props = { music: AmbientMusic; variant?: "floating" | "large" };

/** Play / pause for the background music. It starts by itself where the browser allows, otherwise with the first tap; this pauses and resumes it. */
const MusicControl = ({ music, variant = "large" }: Props) => {
  const { playing, toggle } = music;

  if (variant === "floating") {
    return (
      <button
        type="button"
        onClick={toggle}
        aria-pressed={playing}
        aria-label={playing ? "Pause background music" : "Play background music"}
        className="btn-shine fixed bottom-5 right-5 z-40 flex h-12 w-12 items-center justify-center rounded-full bg-gold-gradient text-maroon-deep shadow-gold transition-transform duration-300 hover:scale-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2"
      >
        {playing ? <Pause className="h-5 w-5" /> : <Music className="h-5 w-5" />}
      </button>
    );
  }

  return (
    <Button type="button" variant="royal" size="xl" onClick={toggle} aria-pressed={playing} className="h-14 px-10 text-sm">
      {playing ? <Pause /> : <Play />}
      {playing ? "Pause Music" : "Play Music"}
    </Button>
  );
};

export default MusicControl;
